#!/bin/bash
# Build a fully-offline LOCALIZED APK: static web bundle → Capacitor sync → debug APK.
#
# Usage:  bash scripts/build-apk.sh [fa|en]
#   fa (default) → download/color-world-fa.apk   «استیک‌من نقاش» — فارسی، مخصوص ایران
#   en           → download/color-world-en.apk   Stickman Painter — English, international
#
# The two APKs differ in:
#   • baked-in default language — NO language chooser and NO language switcher:
#     the Persian build is Persian-only, the English build is English-only
#   • launcher/app name shown on the phone
#   • applicationId for the English build (…en) so both can sit side by side;
#     the Persian build keeps the original id so it updates in place and keeps
#     the saved drawings.
#
# Requires: Android SDK (ANDROID_HOME or android/local.properties) + JDK 17+.
set -e
cd "$(dirname "$0")/.."

L="${1:-fa}"
case "$L" in
  fa)
    APP_NAME='استیک‌من نقاش'
    APP_ID='com.candyteam.colorworld'
    OTHER='en'
    ;;
  en)
    APP_NAME='Stickman Painter'
    APP_ID='com.candyteam.colorworld.en'
    OTHER='fa'
    ;;
  *)
    echo "usage: bash scripts/build-apk.sh [fa|en]" >&2
    exit 1
    ;;
esac

STRINGS="android/app/src/main/res/values/strings.xml"
GRADLE="android/app/build.gradle"

# put the neutral values back so the git sources stay clean
restore() {
  sed -i 's|<string name="app_name">.*</string>|<string name="app_name">استیک‌من نقاش</string>|' "$STRINGS"
  sed -i 's|<string name="title_activity_main">.*</string>|<string name="title_activity_main">استیک‌من نقاش</string>|' "$STRINGS"
  sed -i 's|applicationId ".*"|applicationId "com.candyteam.colorworld"|' "$GRADLE"
}
trap restore EXIT

echo "→ building ${L} APK (${APP_NAME} / ${APP_ID})…"

# 1) static web bundle with the baked-in (and locked) default language
NEXT_PUBLIC_DEFAULT_LANG="$L" bash scripts/build-web-apk.sh

# 2) single-language builds: strip the other language's voice pack from the bundle
if [ -d "out/voice/$OTHER" ]; then
  rm -rf "out/voice/$OTHER"
  echo "→ stripped out/voice/${OTHER} (single-language build)"
fi

# 3) copy web assets + register plugins into the android project
bun x cap sync android

# 4) localize the launcher/app name + application id for THIS build
sed -i "s|<string name=\"app_name\">.*</string>|<string name=\"app_name\">${APP_NAME}</string>|" "$STRINGS"
sed -i "s|<string name=\"title_activity_main\">.*</string>|<string name=\"title_activity_main\">${APP_NAME}</string>|" "$STRINGS"
sed -i "s|applicationId \".*\"|applicationId \"${APP_ID}\"|" "$GRADLE"

# 5) gradle debug APK
( cd android && ./gradlew assembleDebug )

APK="android/app/build/outputs/apk/debug/app-debug.apk"
if [ -f "$APK" ]; then
  mkdir -p download
  cp "$APK" "download/color-world-${L}.apk"
  echo "✓ APK → download/color-world-${L}.apk  (${APP_NAME})"
else
  echo "✗ APK not found at $APK" >&2
  exit 1
fi
