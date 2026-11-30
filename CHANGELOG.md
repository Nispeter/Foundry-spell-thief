# Changelog — Spell Thief

All notable changes to this module will be documented in this file.

---

## [1.5.1] — Current

### Larceny Die rolls
- **Arcane Pickpocket:** *Attempt to Steal* now makes an Intelligence (Arcana) check (the GM sets the DC). A new *Failed Steal: Reduce Damage* activity rolls the Larceny Die without spending another.
- **Improved Arcane Larceny:** on a failed steal, rolls the Larceny Die twice and keeps the higher.
- **Redirect Magic:** rolls Larceny Die + Int modifier for the damage reduction.
- **Status Transposition:** rolls the Larceny Die for the Suppress save bonus.
- **Spell Echo:** rolls the Larceny Die (5+ succeeds).
- **Antimagic Strikes:** Larceny Die damage now also calls for a Constitution save against your spell save DC.
- **README:** script macro to refresh existing characters' features from the compendium.

## [1.5.0]

### Works without Plutonium (native dnd5e)
- **Spell list:** new *Spell Thief Journal* compendium with the Spell Thief spell list and the Arcane Reaver cantrip list, registered with dnd5e (Compendium Browser filter). Also adds class and discipline journal pages.
- **Spell slots:** custom *Half Caster (Spell Thief)* progression, so there are no slots at 1st level, matching the class table (requires dnd5e 5.1+).
- **Proficiencies:** thieves' tools added; multiclass proficiencies added (light armor, simple weapons, thieves' tools).
- **Fighting Style (2nd):** now a real Fighting Style feat choice.
- **Epic Boon (19th):** now a real Epic Boon feat choice.
- **Ability Score Improvements:** a feat can be chosen instead of the ability score increase again.
- **Focus Specialization (7th):** the choice moved to the disciplines. A Hex Broker gets Status Transposition at 3rd level and Arcane Absorption at 7th. Everyone gains *Detect Magic* at will.
- **Limited-use features now spend their uses:** Spell Interception (Arcane Sense), Arcane Absorption, Grand Theft Magic, Arcane Heist and Mirror Cascade gained activities. Plague Broker now spends its own use as well as a Larceny Die.
- **Focus Specialization:** new *Convert Spell Slot* activity (bonus action). Expend a slot of level 1–5 to regain that many Larceny Dice, capped at your maximum.
- **Hex Broker:** Curse Collector grants *Hex* with one free cast per short rest.
- **Arcane Reaver:** Antimagic Strikes grants *Shocking Grasp* and *Chill Touch*; it lists the non-free cantrips to add manually.
- **Starting equipment:** now uses 2024 items; starting gold alternative is 5d4 × 10 gp.
- Fixed feature identifiers. Six features shared the identifier `feature`, which blocked Fighting Style feats.
- Text fixes: Spellcasting, Focus Specialization, Curse Collector, Antimagic Strikes, Ability Score Improvement.

## [1.4.2]

- Fixed feature icons rendering oversized: SVG assets now declare explicit `width`/`height` (required by Foundry to rasterize SVGs — see foundryvtt#9052)

## [1.4.1]

- Changed image directory to module
- Added images to assetse

## [1.4.0] 

### Core Class
- **Equipment:** Changed armour options to studded leather armour or chain shirt
- **Proficiencies:** Removed spears from weapon proficiencies
- **Preparing Spells:** Updated to 5e 2024 edition style — spells prepared count detailed on class table
- **Stolen Spells:** Added restriction to transcribe only wizard spells via Arcane Pickpocket
- **Arcane Pickpocket:** Changed flat DC 14 to enemy spell save DC + spell level
- **Fighting Style:** Updated description to Fighting Style feat (2024 edition)
- **Ability Score Improvement:** Updated description from 5e-tools; changed 19th-level ASI to Epic Boon
- **Arcane Heist:** Added Redirect Magic to the list of free-cost abilities during the feature

### Arcane Reaver
- **Antimagic Strikes:** Removed redundant extra attack line

### Hex Broker
- **Condition Stacking:** Clarified that advantage applies for allies (not only disadvantage for enemies)
- **Curse Collector:** Added ability to learn stolen spells from the warlock spell list

### Mirror Savant
- **Illusory Decoy:** Rewrote description to align with mirror image spell mechanics
- **Swap Fate:** Added Illusory Decoy buff to the swapped target

---

## [1.3.0]

- Focus Specialization feature added (7th level): Status Transposition and Arcane Absorption
- Mirror Savant: Swap Fate redesigned
- Hex Broker: Plague Broker range and targeting clarified

---

## [1.2.0]

- Added Improved Arcane Larceny (11th level): spell cache expanded to two spells, advantage on low-level steals
- Grand Theft Magic (15th level): automatic steal of 4th level or lower spells
- Balance pass on Larceny Dice scaling

---

## [1.1.0]

- Larcenous Disciplines introduced: Arcane Reaver, Hex Broker, Mirror Savant
- Spell Interception added (5th level): Concentration Theft and Arcane Sense
- Arcane Reaver: Spellblade Strike, Arcane Reflex, Antimagic Strikes

---

## [1.0.0] — Initial Release

- Base Spell Thief class with 20 levels
- Core features: Arcane Pickpocket, Cunning Action, Redirect Magic, Fighting Style, Spellcasting
- Larceny Dice system (d6 → d8 → d10 → d12)
- Half-caster progression (Intelligence-based)
- Spell Thief base spell list
- Master Larcenist (17th), Elusive (18th), Arcane Heist (20th)
