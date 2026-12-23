#!/bin/bash
# Build a fully-offline LOCALIZED, RELEASE-SIGNED APK (Candy Team release key).
#
# Usage:  bash scripts/build-apk-release.sh [fa|en]
#   fa (default) → download/color-world-fa.apk   «استیک‌من نقاش» — فارسی، مخصوص ایران
#   en           → download/color-world-en.apk   Stickman Painter — English, international
#
# Same as scripts/build-apk.sh but produces the *release* build signed with
# android/keystore/color-world-release.jks (credentials: android/keystore.properties).
# This is the keystore that must stay the same for every future update.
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
    echo "usage: bash scripts/build-apk-release.sh [fa|en]" >&2
    exit 1
    ;;
esac

if [ ! -f "android/keystore.properties" ] || [ ! -f "android/keystore/color-world-release.jks" ]; then
  echo "✗ release keystore missing (android/keystore/color-world-release.jks + android/keystore.properties)" >&2
  exit 1
fi

STRINGS="android/app/src/main/res/values/strings.xml"
GRADLE="android/app/build.gradle"

# put the neutral values back so the git sources stay clean
restore() {
  sed -i 's|<string name="app_name">.*</string>|<string name="app_name">استیک‌من نقاش</string>|' "$STRINGS"
  sed -i 's|<string name="title_activity_main">.*</string>|<string name="title_activity_main">استیک‌من نقاش</string>|' "$STRINGS"
  sed -i 's|applicationId ".*"|applicationId "com.candyteam.colorworld"|' "$GRADLE"
  # the GameTopia publisher logo ships ONLY in the EN APK — put it back for git
  if [ -f "public/.gametopia-logo-tmp" ]; then
    mv "public/.gametopia-logo-tmp" "public/gametopia-logo.jpg"
  fi
}
trap restore EXIT

# FA builds: hide the publisher logo entirely so it never lands in the APK
PUBLOGO="public/gametopia-logo.jpg"
if [ "$L" = "fa" ] && [ -f "$PUBLOGO" ]; then
  mv "$PUBLOGO" "public/.gametopia-logo-tmp"
  echo "→ publisher logo hidden for FA build (EN-only)"
fi

echo "→ building ${L} RELEASE APK (${APP_NAME} / ${APP_ID})…"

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

# 5) gradle RELEASE APK signed with the Candy Team release key
( cd android && ./gradlew assembleRelease )

APK="android/app/build/outputs/apk/release/app-release.apk"
if [ -f "$APK" ]; then
  mkdir -p download
  cp "$APK" "download/color-world-${L}.apk"
  echo "✓ RELEASE APK → download/color-world-${L}.apk  (${APP_NAME})"
else
  echo "✗ APK not found at $APK" >&2
  exit 1
fi
