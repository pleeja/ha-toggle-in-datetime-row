class HaToggleInDatetimeRow extends HTMLElement {
  setConfig(config) {
    if (!config || !config.entity || !config.toggle_entity) {
      throw new Error('ha-toggle-in-datetime-row requires entity and toggle_entity');
    }

    this.config = config;

    if (this.root) {
      this.root.remove();
    }

    this.datetimeRow = document.createElement('hui-input-datetime-entity-row');
    this.toggle = document.createElement('ha-switch');
    const datetimeConfig = {
      entity: config.entity,
      name: config.name,
      icon: config.icon,
    };
    if (typeof this.datetimeRow.setConfig === 'function') {
      this.datetimeRow.setConfig(datetimeConfig);
    } else {
      // Trigger Home Assistant's lazy loading of the native datetime row.
      window.loadCardHelpers()
        .then(helpers => helpers.createRowElement(datetimeConfig))
        .catch(error => console.error('Failed to load datetime row', error));

      customElements.whenDefined('hui-input-datetime-entity-row').then(() => {
        this.datetimeRow.setConfig(datetimeConfig);
        if (this._hass) {
          this.datetimeRow.hass = this._hass;
        }
      });
    }
    this.toggle.addEventListener('change', () => this.toggleChanged());

    this.root = document.createElement('div');
    this.root.style.display = 'flex';
    this.root.style.alignItems = 'center';
    this.root.style.width = '100%';
    this.root.style.minHeight = '56px';
    this.datetimeRow.style.flex = '1';
    this.toggle.style.flex = '0 0 auto';
    this.toggle.style.marginLeft = '16px';
    this.root.append(this.datetimeRow, this.toggle);
    this.append(this.root);
  }

  set hass(hass) {
    this._hass = hass;
    if (this.datetimeRow) {
      this.datetimeRow.hass = hass;
    }
    if (this.toggle && this.config && hass.states[this.config.toggle_entity]) {
      this.toggle.checked = hass.states[this.config.toggle_entity].state === 'on';
    }
  }

  toggleChanged() {
    if (!this._hass || !this.toggle) {
      return;
    }

    this._hass.callService('input_boolean', 'turn_' + (this.toggle.checked ? 'on' : 'off'), {
      entity_id: this.config.toggle_entity,
    });
  }
}

customElements.define('ha-toggle-in-datetime-row', HaToggleInDatetimeRow);

window.customCards = window.customCards || [];
window.customCards.push({
  type: 'ha-toggle-in-datetime-row',
  name: 'Toggle in datetime row',
  description: 'A native input_datetime editor with an input_boolean toggle.',
});
