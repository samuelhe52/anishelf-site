import type { ImageMetadata } from 'astro';
import type { SaverLayoutId } from '../i18n';
import grid from './screens/iphone/01-poster-grid-view.jpeg';
import gridDark from './screens/iphone/dark/01-poster-grid-view.jpeg';
import gallery from './screens/iphone/02-coverflow-gallery.jpeg';
import galleryDark from './screens/iphone/dark/02-coverflow-gallery.jpeg';
import list from './screens/iphone/03-library-list-view.jpeg';
import listDark from './screens/iphone/dark/03-library-list-view.jpeg';
import detail from './screens/iphone/04-anime-detail-overview.jpeg';
import detailDark from './screens/iphone/dark/04-anime-detail-overview.jpeg';
import manage from './screens/iphone/05-watch-management-sheet.jpeg';
import manageDark from './screens/iphone/dark/05-watch-management-sheet.jpeg';
import stats from './screens/iphone/06-library-stats-overview.jpeg';
import statsDark from './screens/iphone/dark/06-library-stats-overview.jpeg';
import timeline from './screens/iphone/07-timeline.jpeg';
import timelineDark from './screens/iphone/dark/07-timeline.jpeg';
import ipadGrid from './screens/ipad/01-grid-view-inspector.jpeg';
import ipadGridDark from './screens/ipad/dark/01-grid-view-inspector.jpeg';
import ipadStats from './screens/ipad/04-library-stats-and-settings.jpeg';
import ipadStatsDark from './screens/ipad/dark/04-library-stats-and-settings.jpeg';
import ipadTimeline from './screens/ipad/05-timeline-inspector.jpeg';
import ipadTimelineDark from './screens/ipad/dark/05-timeline-inspector.jpeg';
import macGrid from './screens/mac/dark/01-library-window.png';
import saverEditorial from './screens/mac/screen-saver/01-editorial-cover.jpeg';
import saverDeck from './screens/mac/screen-saver/02-deck-fan.jpeg';
import saverTimeline from './screens/mac/screen-saver/04-timeline.jpeg';
import saverWall from './screens/mac/screen-saver/05-cover-wall.jpeg';
import saverPoster from './screens/mac/screen-saver/07-poster-fusion.jpeg';
import saverBackdrop from './screens/mac/screen-saver/08-backdrop.jpeg';
import saverDrift from './screens/mac/screen-saver/09-depth-drift.jpeg';

/** A screenshot and its dark-mode twin, ready to spread onto `<Phone>` or `<Tablet>`. */
export interface Screen {
  src: ImageMetadata;
  dark: ImageMetadata;
}

export const screens = {
  grid: { src: grid, dark: gridDark },
  gallery: { src: gallery, dark: galleryDark },
  list: { src: list, dark: listDark },
  detail: { src: detail, dark: detailDark },
  manage: { src: manage, dark: manageDark },
  stats: { src: stats, dark: statsDark },
  timeline: { src: timeline, dark: timelineDark },
  ipadGrid: { src: ipadGrid, dark: ipadGridDark },
  ipadStats: { src: ipadStats, dark: ipadStatsDark },
  ipadTimeline: { src: ipadTimeline, dark: ipadTimelineDark },
  // The Mac shots exist only in dark mode so far.
  macGrid: { src: macGrid, dark: macGrid },
} satisfies Record<string, Screen>;

/** Screen saver layouts, in the order the showcase plays them. They're dark in both themes. */
export const saverLayouts = [
  { id: 'editorial', src: saverEditorial },
  { id: 'deck', src: saverDeck },
  { id: 'timeline', src: saverTimeline },
  { id: 'wall', src: saverWall },
  { id: 'poster', src: saverPoster },
  { id: 'backdrop', src: saverBackdrop },
  { id: 'drift', src: saverDrift },
] as const satisfies readonly { id: SaverLayoutId; src: ImageMetadata }[];
