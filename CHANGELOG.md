# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project uses [CalVer](https://calver.org/) (`YYYY.M.D`) versioning.

## [Unreleased]

## [2026.11.30] - 2026-11-30

### Fixed

- The card ignored the rows set in a sections view's Layout tab (`grid_options.rows`). It kept the height of its items, leaving a gap under a tall slot or running a few px into the card below a short one. It was meant to fill its slot since v2.3.1 (April 2026), but every update of the card wiped the height it filled the slot with. The card now fills the slot exactly and its rows of items share the space. Items that need more room than the slot has are cut off at the card's edge instead of drawing over the next card. Without set rows the card is as tall as its items, as before.

## [2026.11.28] - 2026-11-28

Stable release of the 2026.11.26-beta.1 pre-release (details in its entry below). The README option tables now list required options first, then the rest A-Z.

## [2026.11.26-beta.1] - 2026-11-26 (pre-release)

### Fixed
- Visual editor: the Icon (On) / Icon (Off) pickers no longer run past the editor and make it scroll sideways. Fields in a row now wrap onto their own lines when the editor is narrow.
- Tapping a `binary_sensor` no longer fails with "Failed to toggle": it called `binary_sensor.turn_on`/`turn_off`, which do not exist. Read-only domains (`binary_sensor`, `sensor`, `person`, `device_tracker`, `sun`, `weather`, `zone`, `event`), and other entities whose state is not on/off, now open the more-info dialog on tap, Enter or Space.
- Other on/off entities such as `group` are switched with `homeassistant.turn_on`/`turn_off`; `group.turn_off` does not exist.
- A `media_player` that is paused, idle or in standby shows OFF, and a tap now calls `turn_on` to match; it called `turn_off`.
- A numeric `name: 0` is shown as "0" on the card and in the editor; it fell back to the friendly name.
- Masonry view height (`getCardSize`) counts the title and skips items without an entity, matching the sections view.
- Visual editor: after a YAML edit, the fields and entity panels show the new config. The editor only drew its fields once, so it kept showing the old values.
- Visual editor: an entity panel's heading follows the current entity and custom name. Changing the entity replaced a custom name in the heading, and clearing the name afterwards showed the old entity.
- Holding Enter or Space toggles an item once; key auto-repeat toggled it again and again.
- Screen readers announce read-only items as "tap for details" instead of "tap to toggle", and those items have no pressed state.
- Many columns, or a long name with no spaces (such as an entity id), in a narrow card pushed the items past the card's edge and over the card beside it. Columns now shrink to fit and long names wrap.
- Sections view: the card height was estimated from the number of items, so a card whose names wrap onto more lines ran over the card below. The card is now exactly as tall as its content (it can no longer be given a fixed height in the layout tab).

### Security
- Entity states, friendly names and config values are escaped before they are written into the card's HTML. A state or name containing `"` could add attributes (including event handlers) to an item; config values (entity, icons, colors, sizes, columns) were inserted raw.

## [2026.11.12] - 2026-11-12

Accessibility improvements (screen reader).

### Fixed
- Visual editor: the Show Last Changed switch is announced by name in current Home Assistant.

## [2026.11.11] - 2026-11-11

### Fixed
- Card styles now apply. They were added to `document.head`, which cannot reach cards inside HA's shadow roots, so the grid layout, focus outline and muted text never showed.
- Keyboard: focus stays on the item after the card updates; Shift+Enter opens more-info (keyboard equivalent of long-press).
- Unavailable items are readable (no 50% opacity) and show an "Unavailable" label.
- Visual editor: accessible buttons and switch, no false required markers, format hints, and errors for invalid colors. After Remove, focus moves to Add Entity.

## [2026.7.19] - 2026-07-19

### Added
- Visual editor now exposes `name_position` (above/below the icon) and a per-item "Show Last Changed" override (Default / Show / Hide).
- Unavailable items now support long-press to open the more-info dialog (helps diagnose the unavailable entity) while remaining non-toggleable.
- Card picker preview: added `preview: true` to card registration and updated `getStubConfig()` to accept the `hass` object, populating items with real switch, binary sensor, light, and input boolean entities instead of a placeholder `switch.example`.

### Changed
- Last-changed timestamps now use Home Assistant's native `ha-relative-time` element, giving self-updating, localized relative times instead of a static clock time.
- `getGridOptions()` derives its row count from the number of items and columns (plus the title) instead of a fixed value, so longer entity lists are not clipped in sections view.
- Switched to CalVer versioning (`YYYY.M.D`).

### Fixed
- Long-press no longer also toggles the entity: the trailing `click` after a long-press (which opens the more-info dialog) is now suppressed.
- Card styles are prefixed (`msic-`) and injected once into the document head, preventing class-name collisions with other cards and duplicate `<style>` blocks per card instance.

## [2.4.0] - 2026-06-04

### Added
- Card suggestion support for HA 2026.6+: the card now appears in the "Community" section of the card picker when the user selects a `binary_sensor`, `switch`, `light`, `input_boolean`, or `automation` entity.

## [2.3.1] - 2026-05-13

### Fixed
- Replace deprecated `ha-textfield` with `ha-selector` in visual editor for compatibility with HA 2026.5.1+
- Add `getGridOptions()` and `height: 100%` for correct sizing in HA sections view

### Changed
- Standardize console.info banner colors

## [2.3.0] - 2026-02-03

### Added
- **Visual Editor**: Full GUI configuration without YAML
  - Card Settings panel: title, columns, icon size, font size, colors, show last changed toggle
  - Entities panel: add/remove entities with expansion panels for each
  - Per-entity customization: entity picker, custom name, icon on/off, color on/off overrides
  - Live preview updates as you configure

### Changed
- **Editor-friendly validation**: Card no longer throws errors during editing, shows placeholder message instead
- **Graceful handling**: Invalid or incomplete configs display helpful "Add entities to display" message

### Fixed
- Card preview now renders correctly in the visual editor
- Fixed crash when items array was undefined or empty

## [2.2.0] - 2025-11-26

### Performance
- **Optimized render updates**: Card now only re-renders when configured entities actually change state, not on every Home Assistant state update
- **Change detection**: Added `_hasEntitiesChanged()` method to intelligently compare entity states
- **Dramatic performance improvement**: Eliminates unnecessary re-renders in systems with many entities updating frequently

### Fixed
- Performance issue where card re-rendered on every HA state update (reported in issue #1)

## [2.1.0] - 2025-01-25

### Added
- **Per-item `show_last_changed` override**: Individual items can now override the global `show_last_changed` setting
- **Full accessibility support**:
  - Keyboard navigation with Tab, Enter, and Space keys
  - ARIA labels and roles for screen readers
  - Focus indicators with visible outline
- **Long-press support**: Hold any item for 500ms to open the more-info dialog
- **Unavailable state handling**: Entities that are unavailable or unknown now display a grayed-out alert icon instead of being hidden
- **Error notifications**: Failed service calls now show toast notifications with error details

### Changed
- **Event handling**: Switched to event delegation pattern for better performance (single event listeners instead of per-item)
- **DOM architecture**: Styles and container are now created once and persisted, with only content updated on state changes
- **Smart state detection**: Domain-aware logic for determining "on" state (covers check position, climate ignores "off", etc.)

### Fixed
- **Icon alignment**: Icons now properly align when mixing items with and without timestamps using visibility-based spacing
- **Render thrashing**: Eliminated constant DOM recreation that caused flickering
- **State object access**: Fixed bug where `entity_id` was incorrectly accessed from state object

### Performance
- Reduced re-renders through better component lifecycle management
- Event delegation eliminates need to re-attach listeners on every render
- Persistent style elements prevent CSS re-parsing

## [2.0.0] - 2024-05-28

### Added
- **Multi-entity type support**: Toggle switches, lights, locks, covers, fans, automations, climate, and media players
- **Name positioning**: Configurable `name_position` option to display entity names above or below icons
- **Smart card sizing**: Dynamic height calculation based on content
- **UI editor hooks**: Added `getConfigElement()` and `getStubConfig()` for future visual editor support

### Changed
- **Rendering approach**: Switched to template-based rendering for ~50% performance improvement
- **Security**: All user-provided content is now HTML-escaped to prevent XSS attacks
- **Code architecture**: Cleaner separation of concerns and better maintainability

### Fixed
- Multiple entity type handling with domain-specific service calls
- Improved error handling for missing entities

## [0.1.0] - Initial Release

### Added
- Basic multi-status indicator card
- Grid layout with configurable columns
- On/off state coloring
- Custom icons
- Last changed timestamps
- Tap-to-toggle for switches
