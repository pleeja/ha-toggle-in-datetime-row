# Toggle in datetime row

A Home Assistant custom row that keeps the native `input_datetime` time editor and adds a toggle for a separate `input_boolean` entity.

## Installation with HACS

In HACS, add this repository as a custom repository with type **Dashboard**. Install it, then add this Lovelace resource:

```yaml
url: /hacsfiles/ha-toggle-in-datetime-row/ha-toggle-in-datetime-row.js
type: module
```

## Manual installation

Copy `ha-toggle-in-datetime-row.js` to `/config/www/` and add it as a Lovelace resource:

```yaml
url: /local/ha-toggle-in-datetime-row.js
type: module
```

## Usage

```yaml
type: entities
entities:
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_maandag
    toggle_entity: input_boolean.wekker_maandag
    name: Maandag
```

The `entity` must be an `input_datetime` configured for time. The row delegates that control to Home Assistant's native datetime entity row, so hours and minutes remain directly editable in the entities card without opening a modal.

For the complete week, add one row per day:

```yaml
type: entities
entities:
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_maandag
    toggle_entity: input_boolean.wekker_maandag
    name: Maandag
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_dinsdag
    toggle_entity: input_boolean.wekker_dinsdag
    name: Dinsdag
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_woensdag
    toggle_entity: input_boolean.wekker_woensdag
    name: Woensdag
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_donderdag
    toggle_entity: input_boolean.wekker_donderdag
    name: Donderdag
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_vrijdag
    toggle_entity: input_boolean.wekker_vrijdag
    name: Vrijdag
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_zaterdag
    toggle_entity: input_boolean.wekker_zaterdag
    name: Zaterdag
  - type: custom:ha-toggle-in-datetime-row
    entity: input_datetime.wekker_zondag
    toggle_entity: input_boolean.wekker_zondag
    name: Zondag
```