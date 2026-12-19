---
title: User Guide
description: Set up AniShelf, add your first anime, and get the most out of tracking, reminders, and sync.
---

## Set up AniShelf {#setup}

AniShelf runs on iPhone and iPad with iOS or iPadOS 26 or later, and as a native Mac app on macOS 26 or later.

The first time you open AniShelf, it asks for a TMDb API key. The Movie Database (TMDb) supplies the titles, posters, and episode details. A key is free for personal use, and you request your own.

## Get a TMDb API key {#api-key}

1. Create a free account on [The Movie Database](https://www.themoviedb.org/signup).
2. Sign in, then go to the [API request page](https://www.themoviedb.org/settings/api/request). You can also find it under API in your account settings.
3. Choose **Personal Use**, then fill in the form:
   - **Application Name:** AniShelf
   - **Application URL:** https://anishelf.konakona.dev
   - **Type of Use:** Mobile Application
   - **Application Summary:** for example, “An anime library app for tracking the series and films I watch.”
   - Fill in your contact details, accept the terms, and click **Subscribe**.
4. Go back to the [API settings page](https://www.themoviedb.org/settings/api) and copy the **API Key** near the bottom. Use the API Key, not the API Read Access Token.
5. Paste the key into AniShelf when it asks. AniShelf checks the key, then asks you to choose the anime info language and the default poster. Tap **Start Using AniShelf** to open your library. To change the key later, open Settings › Metadata & Images and tap **Change API Key**.

## Add anime {#add}

Tap the search button at the bottom right, then search for a series or film by name.

- **Series:** use the slider below the results to add the whole series or individual seasons. Select the series, or one or more seasons, with the button at the top right of the result, then tap **Add to Library**.
- **Films:** select the film and tap **Add to Library**.
- **Several at once:** tap **Batch Add** at the top right of the search page, then enter a list of titles or TMDb IDs.

> Some shows air in parts but are released as a single season with continuous episode numbers. *Frieren: Beyond Journey’s End* is one: its “Season 1” holds all 38 episodes. For shows like this, add the whole series.

## Browse your library {#library}

- Tap the icon at the bottom left to switch between the grid, list, gallery, and timeline views. The gallery uses a CoverFlow layout. To use the classic one, change **Gallery Style** in Settings › Appearance & Interaction.
- On iPhone, turn the phone sideways in the gallery and spread two fingers, or tap the expand button beside Settings, to enter Immersive Mode. Pinch to exit.
- The timeline shows recent and upcoming episodes of the airing anime you’re watching or plan to watch. On Mac, choose **Recently Airing** in the sidebar.
- Use the status bar at the bottom center to show one status at a time, such as Watching.
- Touch and hold an entry for more actions. In list view, swipe an entry left or right to update its status or delete it. Swipe left and tap **Open**, or swipe all the way, to open it in another app. To skip the choice, pick an app under **Swipe Action Opens** in Settings › Appearance & Interaction.
- On Mac, the sidebar holds your library and categories, and the selected entry's details appear in the inspector beside it. Choose File › **New Window** to open another window. On iPad and Mac, each window keeps its own category, filters, sorting, and view mode.
- On iPad and an unfolded iPhone Duo, tap the expand button in the inspector to show the entry full screen. Tap the collapse button to go back.
- To change many entries at once, tap **Select** at the top right of the list or grid view. You can change the status, score, favorite, and dates of the selected entries, or delete them.

## Organize with categories {#categories}

Categories are off by default. To turn them on, open Settings › Library & Tracking and turn on **Library Categories**.

- **Add anime to a category:** in list or grid view, tap **Select**, choose some anime, and tap **Category**. Pick a category to add or remove the selected anime, or tap **New Category…** to create one with them. The menu stays open, so you can pick several categories.
- **When adding anime:** choose one or more categories for the anime you add from search.
- **Switch categories:** tap the title at the top of the library, or choose **Category** in the status bar's menu at the bottom center. **All** shows your whole library. Status filters and sorting still apply inside a category.
- **Manage categories:** choose **Edit Categories…** in the title menu, or tap **Manage Categories** in Settings, to rename, delete, or reorder categories. Deleting a category doesn't remove its anime from your library.
- **Category tabs:** turn on **Sticky Category Strip** to keep category tabs below the navigation bar in list and grid views. Tap a tab to switch. Touch and hold a tab to rename or delete it, or choose **Reorder Tabs**, drag the tabs into place, and tap **Done**.
- **One entry at a time:** touch and hold an entry (right-click on Mac) and choose **Categories**, or change its categories from the detail page. On Mac, you can also drag entries onto a category in the sidebar.

Categories sync with iCloud Sync and are included in backups.

## Create a category from a description {#smart-categories}

With Smart Features, you can describe a category in your own words, such as “mecha shows I rated 4 stars or higher”, and AniShelf finds the matching anime in your library.

1. Open Settings › Smart Features and choose a model. Apple Intelligence runs on your device when it’s supported and turned on. In mainland China, Smart Features that rely on Apple Intelligence may be unavailable even if Apple Intelligence is enabled in Settings. On iOS, iPadOS, and macOS 27 or later, you can instead add your own API key for OpenAI, OpenRouter, Bailian (the key must be from the China (Beijing) region), or DeepSeek.
2. With Library Categories on, choose **Describe…** from **Category** in the status bar’s menu or in the category manager. On Mac, it’s also in the sidebar.
3. Type your description. AniShelf suggests a name, shows the filters it understood, and checks your anime one by one. Tap a poster to include it or leave it out.
4. Tap **Create Category**.

With one of these providers, your description and some details of the anime being checked are sent to that provider. See the [Privacy Policy](/privacy/#smart-features).

## Track what you watch {#track}

Double-tap an entry to open its detail page. There you can record:

- its watch status: Planned, Watching, Watched, or Dropped
- start and finish dates
- episode progress
- your score, and notes for the whole entry or for each episode

Episode progress is off by default. To turn it on, open Settings and turn on **Track Episode Progress** under **Library & Tracking**. The progress control then appears on the detail page while an entry is Watching. Turning the setting off hides your progress but doesn't delete it.

To score an entry, tap a star. Tap the same star again to add a half star, such as 4.5, or drag across the stars to adjust the score.

Tap **Open In** to open the entry in Infuse, Kazumi, or bilibili, or on its homepage. Apps that aren't installed are listed as **Not Installed**.

Scroll down for the overview, voice cast, and a summary of each episode. Tap the heart to favorite the entry, or the share button to make a poster you can send to friends. The **···** menu has more options, such as converting between a series and its seasons, or marking an entry as Dropped. Choose **Refresh Metadata** there to fetch the latest info for just that entry.

On iPhone, turn the phone sideways to see the entry’s artwork full screen, with its details in a panel at the side. Drag the panel to expand it. Touch and hold the artwork to hide everything else until you let go.

## Episode notes {#episode-notes}

Series and seasons can keep a note for each episode alongside the overall note.

- **Write a note:** in the Notes section of the detail page, tap **Overall** or an episode to edit its note. Tap **Other…** to pick another episode.
- **From the episode list:** on iPhone and iPad, touch and hold an episode, then tap **Add Note** in its preview. On Mac, right-click the episode and choose **Add Note**.
- **Bookmark an episode:** swipe right on it in the episode list, or right-click it on Mac.
- **Move or delete a note:** touch and hold the episode’s note button (right-click on Mac), then choose **Move to Episode…** or **Delete Note**.

A series and its seasons share episode notes, so a note written on a season also appears on its series. Episode notes sync with iCloud Sync and are included in backups and exports.

## Rewatch a show {#rewatch}

To watch something again, open its detail page and change its status from Watched to Watching. AniShelf asks **Are You Rewatching?**

- **Start Rewatch** marks the entry as Rewatching and clears its episode progress.
- **Not a Rewatch** only changes the status.

Marking a rewatch as Watched adds one to the entry's rewatch count. Any other status ends the rewatch without counting it. Tap the badge next to the watch status to turn **Rewatching** on or off, or to correct **Times Rewatched**.

## Airing reminders {#reminders}

Eligible series show their broadcast times on the detail page. For a show that’s currently airing, open the **···** menu and choose **Notifications** > **Enable**. AniShelf then schedules a notification for each new episode. Allow notifications when AniShelf asks.

- **Default timing:** in Settings › Airing & Reminders, choose a **Default Timing** from 1 hour before to 1 hour after airtime. It starts at 15 minutes before.
- **Timing for one anime:** in the same **Notifications** menu, choose **Reminder Timing**. Turn off **Use Default**, choose **Before Airtime** or **After Airtime**, then set the hours and minutes.
- **Manage reminders:** in Settings › Airing & Reminders, tap **Reminders** to see every reminder, change its timing, or remove it. **Refresh** reschedules reminders from the latest broadcast times, and **Remove All** removes every reminder on the device.

Broadcast schedules come from TVmaze, so some shows don’t have them. Reminders are set separately on each device.

## Widgets {#widgets}

Add AniShelf widgets to your Home Screen on iPhone and iPad, or to the desktop on Mac:

- **Up Next:** when the next episodes in your library air.
- **Week Ahead:** how many episodes air each day over the next week.
- **Now Watching:** your progress on the shows you’re watching.
- **From Your Shelf** and **Three Picks:** a show or film from your library, or three at once, changing on a schedule.

On iPhone and iPad, Up Next and Now Watching also fit on the Lock Screen, and the **Open Timeline** control can go in Control Center.

To change what a widget shows, touch and hold it (right-click on Mac) and choose **Edit Widget**. From Your Shelf and Three Picks can pick from one **Category**, **Status**, or **Entry Type**, or from your favorites only, and you can set how often they change under **Rotation**. Turn on **Always Show in Full Color** to keep artwork in color when the Home Screen is tinted.

## Sync, back up, and export {#sync}

Tap the settings icon at the top right to open Settings, which also shows your library statistics. These controls are in **Sync & Data**:

- **iCloud Sync:** turn it on for each device, and sign in to the same Apple Account on all of them. Your library, watch progress, and settings stay in sync. The first time you turn it on, AniShelf may ask which data to keep. See [Resolve an iCloud Sync conflict](#icloud-conflict).
- **Backup & Restore:** **Backup** saves your whole library and settings to a `.mallib` file. Your TMDb API key isn’t included. **Restore** replaces your current library with the backup, so make a new backup first if you want to keep what you have now.
- **Export as:** save your library as TXT, CSV, TSV, JSON, or XLSX to read or use in other apps.

> Only `.mallib` backups can be restored. AniShelf can’t import an exported file. Turn off iCloud Sync before you restore a backup, then turn it on again afterward.

With iCloud Sync on, you can also read your library from the command line with [anishelf-cli](/#terminal).

## Change the anime info language {#language}

AniShelf can show titles, overviews, and other anime info in English, Chinese, or Japanese. By default, it follows your device’s language. To choose one, open Settings › Language, turn off **Follow System**, and pick a language.

Posters prefer the anime’s original language by default. To show posters in your anime info language when TMDb has one, choose **Follow Anime Info Language** under Default Poster on the same page.

The new language applies only to info that AniShelf fetches afterward. AniShelf asks whether to refresh your existing entries. Tap **Refresh** to update them now. With a large library, this can take a while. To refresh later, tap **Refresh Infos** in Settings › Metadata & Images. To refresh one entry, choose **Refresh Metadata** in the **···** menu on its detail page.

## Show your library as a Mac screen saver {#screen-saver}

On Mac, AniShelf can turn your library into a screen saver. Open Settings › **Screen Saver**. The preview at the top updates as you change the settings.

1. Under **Show**, choose **Favorites**, **Watched**, or **All Library Entries**. With Library Categories on, you can also choose one of your categories. Under **Entry Type**, choose **All**, **Series**, or **Movies**.
2. Choose a **Layout**: Editorial Cover, Deck, Timeline, Wall, Poster, Backdrop, or Depth Drift. Deck, Poster, and Wall each have two modes: Fan or Pile, Focus or Fusion, and Cover or Flip.
3. Under **Customize**, adjust the layout, such as the interval between slides or the number of rows. For Timeline, **Date Source** orders entries by **Date On Air** or by your **Watch Dates**. Under **Details**, choose what appears with each entry, such as the tagline, overview, or your score.
4. Under **Setup**, click **Install…** and follow the macOS prompt. Then click **Open Wallpaper Settings**, click **Screen Saver…**, and choose AniShelf under **Other** at the bottom of the list. If AniShelf asks for access to your Pictures folder, allow it.

Once it’s installed, AniShelf saves the artwork the screen saver needs in `~/Pictures/AniShelf Screen Saver` and updates it when your library or these settings change. The line under **Setup** shows whether the artwork is up to date. The screen saver doesn’t connect to the network. See the [Privacy Policy](/privacy/#screen-saver).

To remove it, click **Uninstall Screen Saver…**. AniShelf stops updating the screen saver and deletes its artwork. To finish, click **Open Wallpaper Settings**, click **Screen Saver…**, Control-click AniShelf, and choose **Delete “AniShelf”**.

## Troubleshooting {#troubleshooting}

### The API key won’t validate, or search finds nothing {#tmdb-connection}

Access to TMDb can be unreliable on some networks. Try these steps:

1. Check that you copied the API Key, not the API Read Access Token.
2. Turn your VPN or network proxy off or on. Some proxy rules interfere with TMDb.
3. Turn on **Use TMDb Proxy** in Settings › Metadata & Images. AniShelf then sends TMDb requests through the developer’s relay server instead of directly to TMDb.

If you already use a VPN or another proxy, leave **Use TMDb Proxy** off. Connecting to TMDb directly is usually faster and more reliable. Posters and other images don’t go through the relay, so they can still fail to load on some networks. To learn what the relay receives, see the [Privacy Policy](/privacy/#relay).

### Resolve an iCloud Sync conflict {#icloud-conflict}

When you turn on iCloud Sync, or rebuild it, AniShelf compares the library on this device with the one in iCloud. If the same anime has different data in each place, AniShelf shows **Resolve iCloud Sync Conflict** and the number of affected entries.

- **Use iCloud:** keep the iCloud version of those entries. This device’s changes to them are replaced.
- **Use This Device:** keep this device’s version and upload it to iCloud. Your other devices get it the next time they sync.
- **Cancel:** turn iCloud Sync off. Your library doesn’t change.

Either way, anime that exist in only one place are kept. If you aren’t sure which version is right, cancel, make a backup, and then turn iCloud Sync on again.

### iCloud Sync shows an error or sync issues {#icloud-issues}

Open Settings › Sync & Data and check the status under iCloud Sync.

1. If the last sync failed, tap **Retry**. If iCloud storage is full, free up space or upgrade your plan first.
2. If an orange line such as “3 sync issues” appears under the status, tap it to open **Sync Issues**, which explains each problem:
   - **Entries not loaded:** AniShelf retries these automatically. If TMDb no longer lists an entry, you can tap **Discard from iCloud…** to delete it. The deletion syncs to your other devices.
   - **Changes not uploaded:** iCloud didn’t accept these changes. They stay on this device, and AniShelf tries again on later syncs.
   - **Unreadable records:** a newer version of AniShelf may have saved these. Update AniShelf on this device.
3. If problems continue, tap **Rebuild iCloud Sync** in Settings › Sync & Data. AniShelf fetches your iCloud library again and reconciles it with this device. It may ask you to [resolve a conflict](#icloud-conflict).

### iCloud Sync says iCloud Data Deleted {#icloud-deleted}

This appears when AniShelf’s iCloud data was deleted in your device’s iCloud settings. Your library on this device is unchanged. In Settings › Sync & Data, choose what happens next:

- **Upload This Library:** re-create AniShelf’s iCloud data from the library on this device. Your other devices sync with it again.
- **Turn Off iCloud Sync:** keep using this library on this device only.

### AniShelf asks you to update before opening your library {#update-required}

A newer version of AniShelf saved your library, for example on another device or after you went back to an older build. Your library is safe: AniShelf hasn’t changed or moved it, and iCloud Sync is paused. Tap **Open App Store** and update AniShelf to open it.

### The Mac screen saver shows a message instead of your library {#screen-saver-message}

- **“AniShelf has a newer screen saver”:** after AniShelf updates, its screen saver needs to be installed again. Open Settings › Screen Saver and click **Install…**. If the message is still there after you reinstall, quit System Settings. In Activity Monitor, search for `legacyScreenSaver`, select only the processes with exactly that name, click the Stop button, and choose **Quit**. Then reopen System Settings and preview AniShelf again.
- **“Set up the screen saver in AniShelf”:** AniShelf hasn’t saved any artwork yet, or you uninstalled the screen saver in AniShelf. Open Settings › Screen Saver and click **Install…**.

### AniShelf uses a lot of storage {#storage}

Since version 1.108.0, AniShelf caches images at a smaller size, but images cached by earlier versions stay until you clear them. In Settings › Metadata & Images, tap **Check Metadata Cache Size**, then **Clear Cache**. Then tap **Prefetch Images** to download them again.

### Smart Features are unavailable, but Apple Intelligence is on {#smart-features-unavailable}

In mainland China, Apple doesn’t open its on-device Foundation Models to third-party apps. Smart Features that rely on Apple Intelligence may be unavailable even if Apple Intelligence is enabled in Settings. Siri and other system features can still use Apple Intelligence. If the Apple Intelligence row in Settings › Smart Features shows **Not available on this device**, you can still use your own API key on iOS, iPadOS, and macOS 27 or later. Open Settings › Smart Features and add a key for OpenAI, OpenRouter, Bailian, or DeepSeek.

### Something else isn’t working {#other-problems}

See [Support](/support/) to report a bug or get help.

## FAQ {#faq}

### Can I watch or download anime with AniShelf? {#streaming}

No. AniShelf only keeps track of what you watch. It doesn’t stream, download, or link to episodes, and it isn’t a manga or novel reader.

### Can AniShelf sync with AniList, Bangumi, or TMDb? {#other-services}

Not yet. Syncing watch data with other services is planned, with no release date.

### Does AniShelf work on versions earlier than iOS 26? {#older-versions}

No. The app’s design relies on Liquid Glass, which needs iOS, iPadOS, and macOS 26 or later.

### Is there an Android version? {#android}

There are no plans for one.
