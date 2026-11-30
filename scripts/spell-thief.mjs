/**
 * Spell Thief — runtime setup for the dnd5e system (no Plutonium required).
 *
 * The Spell Thief is a half-caster whose Spellcasting feature starts at 2nd level, so it has no
 * spell slots at 1st level (the class table goes 0 / 2 / 3 / 3 / 4+2 ...). dnd5e's modern "half"
 * progression rounds up and would grant two slots at 1st level, so the class item uses this
 * round-down progression instead. Must run before dnd5e builds its spellcasting models (i18nInit).
 */
Hooks.once("init", () => {
  const progressions = CONFIG.DND5E?.spellcasting?.spell?.progression;
  if ( !progressions ) {
    console.warn("Spell Thief | CONFIG.DND5E.spellcasting.spell.progression not found; dnd5e 5.1+ is required.");
    return;
  }
  progressions.spellThief = {
    label: "Half Caster (Spell Thief)",
    divisor: 2,
    roundUp: false
  };
});

/**
 * Focus Specialization's "Convert Spell Slot" regains Larceny Dice through a negative item-uses
 * consumption. dnd5e doesn't cap recovery at the maximum, and `uses.spent` below 0 fails validation,
 * so clamp it: you can't exceed your normal maximum number of Larceny Dice.
 */
Hooks.on("dnd5e.activityConsumption", (activity, usageConfig, messageConfig, updates) => {
  for ( const update of updates?.item ?? [] ) {
    if ( update["system.uses.spent"] < 0 ) update["system.uses.spent"] = 0;
    if ( update.system?.uses?.spent < 0 ) update.system.uses.spent = 0;
  }
});
