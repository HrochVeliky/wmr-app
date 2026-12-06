// AUTOGENEROVÁNO skriptem scripts/build.ts z packs/wmr-official – needitovat ručně.
import type { DataPack } from "./types.ts";

export const BUNDLED_PACK: DataPack = {
  "schema": 1,
  "id": "wmr-official",
  "name": "Warmaster Revolution – Official armies",
  "channel": "stable",
  "version": "2.26",
  "armies": [
    {
      "id": "albion",
      "name": "Albion",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 56
      },
      "units": [
        {
          "id": "warriors",
          "name": "Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "slingers",
          "name": "Slingers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": 1,
          "max": 6
        },
        {
          "id": "ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 2,
          "rules": [
            "r1-ogres"
          ]
        },
        {
          "id": "wolfhounds",
          "name": "Wolfhounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 6
        },
        {
          "id": "riders",
          "name": "Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 4
        },
        {
          "id": "chariots",
          "name": "Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": 1,
          "max": 4
        },
        {
          "id": "giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r2-giant"
          ]
        },
        {
          "id": "giant-eagles",
          "name": "Giant Eagles",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "r3-giant-eagle"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "druid",
          "name": "Druid",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "giant-eagle",
          "name": "Giant Eagle",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "druid"
            ]
          },
          "rules": [
            "r4-giant-eagle-mount"
          ]
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "druid"
            ]
          },
          "rules": [
            "r5-chariot-mount"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-ogres",
          "title": "Ogres",
          "summary": "See Warmaster Revolution Armies, p. 57, rule 1."
        },
        {
          "id": "r2-giant",
          "title": "Giant",
          "summary": "See Warmaster Revolution Armies, p. 57, rule 2."
        },
        {
          "id": "r3-giant-eagle",
          "title": "Giant Eagle",
          "summary": "See Warmaster Revolution Armies, p. 57, rule 3."
        },
        {
          "id": "r4-giant-eagle-mount",
          "title": "Giant Eagle Mount",
          "summary": "See Warmaster Revolution Armies, p. 57, rule 4."
        },
        {
          "id": "r5-chariot-mount",
          "title": "Chariot Mount",
          "summary": "See Warmaster Revolution Armies, p. 57, rule 5."
        },
        {
          "id": "r6-fenbeast",
          "title": "Fenbeast",
          "summary": "See Warmaster Revolution Armies, p. 57, rule 6."
        }
      ]
    },
    {
      "id": "araby",
      "name": "Araby",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 46
      },
      "units": [
        {
          "id": "spearmen",
          "name": "Spearmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "bowmen",
          "name": "Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": 2,
          "max": null
        },
        {
          "id": "guards",
          "name": "Guards",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 4,
          "rules": [
            "r1-guards"
          ]
        },
        {
          "id": "knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": null
        },
        {
          "id": "desert-riders",
          "name": "Desert Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": null,
          "rules": [
            "r2-desert-riders"
          ]
        },
        {
          "id": "camel-riders",
          "name": "Camel Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 100,
          "min": null,
          "max": 2,
          "rules": [
            "r3-camel-riders"
          ]
        },
        {
          "id": "magic-carpets",
          "name": "Magic Carpets",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "1/2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r4-magic-carpets"
          ]
        },
        {
          "id": "elephants",
          "name": "Elephants",
          "kind": "troop",
          "type": "monster",
          "attacks": "5",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 200,
          "min": null,
          "max": 1,
          "rules": [
            "r5-elephants"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "wizard",
          "name": "Wizard",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "flying-carpet",
          "name": "Flying Carpet",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "wizard"
            ]
          },
          "rules": [
            "r6-flying-carpet"
          ]
        },
        {
          "id": "elephant",
          "name": "Elephant",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 65,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "wizard"
            ]
          },
          "rules": [
            "r7-elephant"
          ]
        },
        {
          "id": "djinn",
          "name": "Djinn",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2/+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 90,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "wizard"
            ]
          },
          "rules": [
            "r8-djinn"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-guards",
          "title": "Guards",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 1."
        },
        {
          "id": "r2-desert-riders",
          "title": "Desert Riders",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 2."
        },
        {
          "id": "r3-camel-riders",
          "title": "Camel Riders",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 3."
        },
        {
          "id": "r4-magic-carpets",
          "title": "Magic Carpets",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 4."
        },
        {
          "id": "r5-elephants",
          "title": "Elephants",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 5."
        },
        {
          "id": "r6-flying-carpet",
          "title": "Flying Carpet",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 6."
        },
        {
          "id": "r7-elephant",
          "title": "Elephant",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 7."
        },
        {
          "id": "r8-djinn",
          "title": "Djinn",
          "summary": "See Warmaster Revolution Armies, p. 47, rule 8."
        }
      ]
    },
    {
      "id": "beastmen",
      "name": "Beastmen",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 71
      },
      "units": [
        {
          "id": "gor",
          "name": "Gor",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null,
          "rules": [
            "r1-gor-ungor"
          ]
        },
        {
          "id": "ungor",
          "name": "Ungor",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null,
          "rules": [
            "r1-gor-ungor"
          ]
        },
        {
          "id": "bestigors",
          "name": "Bestigors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "minotaurs",
          "name": "Minotaurs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 2,
          "rules": [
            "r2-minotaurs"
          ]
        },
        {
          "id": "centigors",
          "name": "Centigors",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 2,
          "rules": [
            "r3-centigors"
          ]
        },
        {
          "id": "chaos-hounds",
          "name": "Chaos Hounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 6
        },
        {
          "id": "dragon-ogres",
          "name": "Dragon Ogres",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 230,
          "min": null,
          "max": 1,
          "rules": [
            "r4-dragon-ogres"
          ]
        },
        {
          "id": "chaos-spawn",
          "name": "Chaos Spawn",
          "kind": "troop",
          "type": "monster",
          "attacks": "3/3",
          "hits": 4,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r5-chaos-spawn"
          ]
        },
        {
          "id": "dragon-ogre-shaggoth",
          "name": "Dragon Ogre Shaggoth",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 160,
          "min": null,
          "max": 1,
          "rules": [
            "r6-dragon-ogre-shaggoth"
          ]
        },
        {
          "id": "beastlord",
          "name": "Beastlord",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "doombull",
          "name": "Doombull",
          "kind": "character",
          "type": "hero",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r7-doombull"
          ]
        },
        {
          "id": "wargor",
          "name": "Wargor",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "bray-shaman",
          "name": "Bray Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "tuskgor-chariot",
          "name": "Tuskgor Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "beastlord",
              "wargor"
            ]
          },
          "rules": [
            "r8-tuskgor-chariot"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-gor-ungor",
          "title": "Gor/Ungor",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 1."
        },
        {
          "id": "r2-minotaurs",
          "title": "Minotaurs",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 2."
        },
        {
          "id": "r3-centigors",
          "title": "Centigors",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 3."
        },
        {
          "id": "r4-dragon-ogres",
          "title": "Dragon Ogres",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 4."
        },
        {
          "id": "r5-chaos-spawn",
          "title": "Chaos Spawn",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 5."
        },
        {
          "id": "r6-dragon-ogre-shaggoth",
          "title": "Dragon Ogre Shaggoth",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 6."
        },
        {
          "id": "r7-doombull",
          "title": "Doombull",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 7."
        },
        {
          "id": "r8-tuskgor-chariot",
          "title": "Tuskgor Chariot",
          "summary": "See Warmaster Revolution Armies, p. 72, rule 8."
        }
      ]
    },
    {
      "id": "bretonnia",
      "name": "Bretonnia",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 31
      },
      "units": [
        {
          "id": "men-at-arms",
          "name": "Men-at-Arms",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 1,
          "max": null
        },
        {
          "id": "bowmen",
          "name": "Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "peasants",
          "name": "Peasants",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": 4,
          "rules": [
            "r1-peasants"
          ]
        },
        {
          "id": "squires",
          "name": "Squires",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": 1,
          "max": 4
        },
        {
          "id": "knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 1,
          "max": null,
          "rules": [
            "r2-knights"
          ]
        },
        {
          "id": "grail-knights",
          "name": "Grail Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 120,
          "min": null,
          "max": 1,
          "rules": [
            "r2-knights",
            "r3-grail-knights"
          ]
        },
        {
          "id": "pegasus-knights",
          "name": "Pegasus Knights",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r2-knights",
            "r4-pegasus-knights"
          ]
        },
        {
          "id": "trebuchet",
          "name": "Trebuchet",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/4",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 100,
          "min": null,
          "max": 1,
          "rules": [
            "r5-trebuchet"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "enchantress",
          "name": "Enchantress",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "unicorn",
          "name": "Unicorn",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "enchantress"
            ]
          },
          "rules": [
            "r6-unicorn"
          ]
        },
        {
          "id": "pegasus",
          "name": "Pegasus",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "enchantress"
            ]
          },
          "rules": [
            "r7-pegasus"
          ]
        },
        {
          "id": "hippogriff",
          "name": "Hippogriff",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero"
            ]
          },
          "rules": [
            "r8-hippogriff"
          ]
        },
        {
          "id": "grail-reliquae",
          "name": "Grail Reliquae",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "-",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 60,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "peasants"
            ]
          },
          "rules": [
            "r9-grail-reliquae"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-peasants",
          "title": "Peasants",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 1."
        },
        {
          "id": "r2-knights",
          "title": "Knights",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 2."
        },
        {
          "id": "r3-grail-knights",
          "title": "Grail Knights",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 3."
        },
        {
          "id": "r4-pegasus-knights",
          "title": "Pegasus Knights",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 4."
        },
        {
          "id": "r5-trebuchet",
          "title": "Trebuchet",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 5."
        },
        {
          "id": "r6-unicorn",
          "title": "Unicorn",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 6."
        },
        {
          "id": "r7-pegasus",
          "title": "Pegasus",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 7."
        },
        {
          "id": "r8-hippogriff",
          "title": "Hippogriff",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 8."
        },
        {
          "id": "r9-grail-reliquae",
          "title": "Grail Reliquae",
          "summary": "See Warmaster Revolution Armies, p. 32, rule 9."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "grail-reliquae",
          "max": 1
        }
      ]
    },
    {
      "id": "cathay",
      "name": "Cathay",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 78
      },
      "units": [
        {
          "id": "bannermen",
          "name": "Bannermen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 50,
          "min": 3,
          "max": null
        },
        {
          "id": "crossbows",
          "name": "Crossbows",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": 1,
          "max": null
        },
        {
          "id": "handguns",
          "name": "Handguns",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 50,
          "min": null,
          "max": null,
          "rules": [
            "r1-handguns"
          ]
        },
        {
          "id": "terracotta-warriors",
          "name": "Terracotta Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": 6,
          "rules": [
            "r2-terracotta-warriors"
          ]
        },
        {
          "id": "maneaters",
          "name": "Maneaters",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 1
        },
        {
          "id": "imperial-cavalry",
          "name": "Imperial Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2
        },
        {
          "id": "hu-cavalry",
          "name": "Hu Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 3,
          "rules": [
            "r3-hu-cavalry"
          ]
        },
        {
          "id": "rocket-launcher",
          "name": "Rocket Launcher",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/1D6",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 55,
          "min": null,
          "max": 1,
          "rules": [
            "r4-rocket-launcher"
          ]
        },
        {
          "id": "triple-bows",
          "name": "Triple Bows",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+skewer",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r5-triple-bows"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "sorcerer",
          "name": "Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "sorcerer"
            ]
          }
        },
        {
          "id": "celestial-dragon",
          "name": "Celestial Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": 1,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "sorcerer"
            ]
          },
          "rules": [
            "r6-celestial-dragon"
          ]
        },
        {
          "id": "tiger",
          "name": "Tiger",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero"
            ]
          },
          "rules": [
            "r7-tiger"
          ]
        },
        {
          "id": "qilin",
          "name": "Qilin",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "sorcerer"
            ]
          },
          "rules": [
            "r8-qilin"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-handguns",
          "title": "Handguns",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 1."
        },
        {
          "id": "r2-terracotta-warriors",
          "title": "Terracotta Warriors",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 2."
        },
        {
          "id": "r3-hu-cavalry",
          "title": "Hu Cavalry",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 3."
        },
        {
          "id": "r4-rocket-launcher",
          "title": "Rocket Launcher",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 4."
        },
        {
          "id": "r5-triple-bows",
          "title": "Triple Bows",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 5."
        },
        {
          "id": "r6-celestial-dragon",
          "title": "Celestial Dragon",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 6."
        },
        {
          "id": "r7-tiger",
          "title": "Tiger",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 7."
        },
        {
          "id": "r8-qilin",
          "title": "Qilin",
          "summary": "See Warmaster Revolution Armies, p. 79, rule 8."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "celestial-dragon",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "handguns",
          "countsTowardMinOf": "crossbows",
          "perThousand": 100
        }
      ]
    },
    {
      "id": "chaos-dwarfs",
      "name": "Chaos Dwarfs",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 65
      },
      "units": [
        {
          "id": "chaos-dwarfs",
          "name": "Chaos Dwarfs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 2,
          "max": 4
        },
        {
          "id": "blunderbusses",
          "name": "Blunderbusses",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/2",
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r1-blunderbusses"
          ]
        },
        {
          "id": "hobgoblins",
          "name": "Hobgoblins",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": null,
          "rules": [
            "r2-hobgoblins"
          ]
        },
        {
          "id": "black-orcs",
          "name": "Black Orcs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1
        },
        {
          "id": "orc-slaves",
          "name": "Orc Slaves",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 2,
          "rules": [
            "r3-orc-slaves"
          ]
        },
        {
          "id": "hobgoblin-wolf-riders",
          "name": "Hobgoblin Wolf Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": null,
          "rules": [
            "r2-hobgoblins"
          ]
        },
        {
          "id": "bull-centaurs",
          "name": "Bull Centaurs",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 2
        },
        {
          "id": "earthshaker-cannon",
          "name": "Earthshaker Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r4-earthshaker-cannon"
          ]
        },
        {
          "id": "death-rocket",
          "name": "Death Rocket",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/1D6",
          "hits": 2,
          "armour": 6,
          "command": null,
          "unitSize": "1",
          "points": 60,
          "min": null,
          "max": 1,
          "rules": [
            "r5-death-rocket"
          ]
        },
        {
          "id": "bolt-thrower",
          "name": "Bolt Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+skewer",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r6-bolt-thrower"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "sorcerer",
          "name": "Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "great-taurus",
          "name": "Great Taurus",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "sorcerer"
            ]
          },
          "rules": [
            "r7-great-taurus"
          ]
        },
        {
          "id": "lammasu",
          "name": "Lammasu",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 35,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "sorcerer"
            ]
          },
          "rules": [
            "r8-lammasu"
          ]
        },
        {
          "id": "sorcerer-lord",
          "name": "Sorcerer Lord",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "-",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 25,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general"
            ]
          },
          "rules": [
            "r9-sorcerer-lord"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-blunderbusses",
          "title": "Blunderbusses",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 1."
        },
        {
          "id": "r2-hobgoblins",
          "title": "Hobgoblins",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 2."
        },
        {
          "id": "r3-orc-slaves",
          "title": "Orc Slaves",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 3."
        },
        {
          "id": "r4-earthshaker-cannon",
          "title": "Earthshaker Cannon",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 4."
        },
        {
          "id": "r5-death-rocket",
          "title": "Death Rocket",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 5."
        },
        {
          "id": "r6-bolt-thrower",
          "title": "Bolt Thrower",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 6."
        },
        {
          "id": "r7-great-taurus",
          "title": "Great Taurus",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 7."
        },
        {
          "id": "r8-lammasu",
          "title": "Lammasu",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 8."
        },
        {
          "id": "r9-sorcerer-lord",
          "title": "Sorcerer Lord",
          "summary": "See Warmaster Revolution Armies, p. 66, rule 9."
        }
      ],
      "minCredits": [
        {
          "unit": "blunderbusses",
          "countsTowardMinOf": "chaos-dwarfs",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "chaos",
      "name": "Chaos",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 13
      },
      "units": [
        {
          "id": "chaos-warriors",
          "name": "Chaos Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": 1,
          "max": null
        },
        {
          "id": "chaos-marauders",
          "name": "Chaos Marauders",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 1,
          "max": null
        },
        {
          "id": "ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 1,
          "rules": [
            "r1-ogres"
          ]
        },
        {
          "id": "trolls",
          "name": "Trolls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r2-trolls"
          ]
        },
        {
          "id": "marauder-horsemen",
          "name": "Marauder Horsemen",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 4
        },
        {
          "id": "chaos-knights",
          "name": "Chaos Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 180,
          "min": null,
          "max": 2
        },
        {
          "id": "chaos-hounds",
          "name": "Chaos Hounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 2
        },
        {
          "id": "chaos-chariots",
          "name": "Chaos Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 3
        },
        {
          "id": "harpies",
          "name": "Harpies",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r3-harpies"
          ]
        },
        {
          "id": "dragon-ogres",
          "name": "Dragon Ogres",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 230,
          "min": null,
          "max": 1,
          "rules": [
            "r4-dragon-ogres"
          ]
        },
        {
          "id": "chaos-spawn",
          "name": "Chaos Spawn",
          "kind": "troop",
          "type": "monster",
          "attacks": "3/3",
          "hits": 4,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r5-spawn"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "sorcerer",
          "name": "Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "chaos-dragon",
          "name": "Chaos Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "sorcerer"
            ]
          },
          "rules": [
            "r6-chaos-dragon"
          ]
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "sorcerer"
            ]
          },
          "rules": [
            "r7-chariot-mount"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-ogres",
          "title": "Ogres",
          "summary": "See Warmaster Revolution Armies, p. 14, rule 1."
        },
        {
          "id": "r2-trolls",
          "title": "Trolls",
          "summary": "See Warmaster Revolution Armies, p. 14, rule 2."
        },
        {
          "id": "r3-harpies",
          "title": "Harpies",
          "summary": "See Warmaster Revolution Armies, p. 14, rule 3."
        },
        {
          "id": "r4-dragon-ogres",
          "title": "Dragon Ogres",
          "summary": "See Warmaster Revolution Armies, p. 14, rule 4."
        },
        {
          "id": "r5-spawn",
          "title": "Spawn",
          "summary": "See Warmaster Revolution Armies, p. 14, rule 5."
        },
        {
          "id": "r6-chaos-dragon",
          "title": "Chaos Dragon",
          "summary": "See Warmaster Revolution Armies, p. 14, rule 6."
        },
        {
          "id": "r7-chariot-mount",
          "title": "Chariot Mount",
          "summary": "See Warmaster Revolution Armies, p. 14, rule 7."
        }
      ]
    },
    {
      "id": "daemons",
      "name": "Daemons",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 40
      },
      "units": [
        {
          "id": "daemon-horde",
          "name": "Daemon Horde",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 3,
          "max": null
        },
        {
          "id": "daemon-swarm",
          "name": "Daemon Swarm",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": 4,
          "rules": [
            "r1-daemon-swarms"
          ]
        },
        {
          "id": "daemon-cavalry",
          "name": "Daemon Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3
        },
        {
          "id": "daemon-hounds",
          "name": "Daemon Hounds",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2
        },
        {
          "id": "daemon-beasts",
          "name": "Daemon Beasts",
          "kind": "troop",
          "type": "monster",
          "attacks": "5",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 200,
          "min": null,
          "max": 1
        },
        {
          "id": "daemon-flyers",
          "name": "Daemon Flyers",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r2-daemon-flyers"
          ]
        },
        {
          "id": "greater-daemon",
          "name": "Greater Daemon",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 6,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 280,
          "min": null,
          "max": 1,
          "rules": [
            "r3-greater-daemons"
          ]
        },
        {
          "id": "daemon-overlord",
          "name": "Daemon Overlord",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1,
          "rules": [
            "r4-daemon-overlord"
          ]
        },
        {
          "id": "daemon-lord-hero",
          "name": "Daemon Lord Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "daemon-sorcerer",
          "name": "Daemon Sorcerer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "daemonic-wings",
          "name": "Daemonic Wings",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "-",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "daemon-overlord",
              "daemon-lord-hero",
              "daemon-sorcerer"
            ]
          },
          "rules": [
            "r5-daemonic-wings"
          ]
        },
        {
          "id": "favour-of-the-gods",
          "name": "Favour of the Gods",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 50,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "daemon-overlord",
              "daemon-lord-hero",
              "daemon-sorcerer"
            ]
          },
          "rules": [
            "r6-favour-of-the-gods"
          ]
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "daemon-overlord",
              "daemon-lord-hero",
              "daemon-sorcerer"
            ]
          },
          "rules": [
            "r7-chariot-mount"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-daemon-swarms",
          "title": "Daemon Swarms",
          "summary": "See Warmaster Revolution Armies, p. 41, rule 1."
        },
        {
          "id": "r2-daemon-flyers",
          "title": "Daemon Flyers",
          "summary": "See Warmaster Revolution Armies, p. 41, rule 2."
        },
        {
          "id": "r3-greater-daemons",
          "title": "Greater Daemons",
          "summary": "See Warmaster Revolution Armies, p. 41, rule 3."
        },
        {
          "id": "r4-daemon-overlord",
          "title": "Daemon Overlord",
          "summary": "See Warmaster Revolution Armies, p. 41, rule 4."
        },
        {
          "id": "r5-daemonic-wings",
          "title": "Daemonic Wings",
          "summary": "See Warmaster Revolution Armies, p. 41, rule 5."
        },
        {
          "id": "r6-favour-of-the-gods",
          "title": "Favour of the Gods",
          "summary": "See Warmaster Revolution Armies, p. 41, rule 6."
        },
        {
          "id": "r7-chariot-mount",
          "title": "Chariot Mount",
          "summary": "See Warmaster Revolution Armies, p. 41, rule 7."
        }
      ]
    },
    {
      "id": "dark-elves",
      "name": "Dark Elves",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 37
      },
      "units": [
        {
          "id": "spearmen",
          "name": "Spearmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 1,
          "max": null,
          "rules": [
            "r1-crossbowmen-and-dark-riders"
          ]
        },
        {
          "id": "witch-elves",
          "name": "Witch Elves",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r2-witch-elves"
          ]
        },
        {
          "id": "dark-riders",
          "name": "Dark Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 3,
          "rules": [
            "r1-crossbowmen-and-dark-riders"
          ]
        },
        {
          "id": "cold-one-knights",
          "name": "Cold One Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 130,
          "min": null,
          "max": 3,
          "rules": [
            "r3-cold-one-knights"
          ]
        },
        {
          "id": "harpies",
          "name": "Harpies",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r4-harpies"
          ]
        },
        {
          "id": "war-hydra",
          "name": "War Hydra",
          "kind": "troop",
          "type": "monster",
          "attacks": "6/2",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r5-war-hydra"
          ]
        },
        {
          "id": "bolt-thrower",
          "name": "Bolt Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 55,
          "min": null,
          "max": 1,
          "rules": [
            "r6-bolt-thrower"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 155,
          "min": 1,
          "max": 1,
          "rules": [
            "r7-general"
          ]
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "sorceress",
          "name": "Sorceress",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "manticore",
          "name": "Manticore",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "sorceress"
            ]
          },
          "rules": [
            "r8-manticore"
          ]
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "sorceress"
            ]
          }
        },
        {
          "id": "cauldron-of-blood",
          "name": "Cauldron of Blood",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "sorceress"
            ]
          },
          "rules": [
            "r9-cauldron-of-blood"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-crossbowmen-and-dark-riders",
          "title": "Crossbowmen and Dark Riders",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 1."
        },
        {
          "id": "r2-witch-elves",
          "title": "Witch Elves",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 2."
        },
        {
          "id": "r3-cold-one-knights",
          "title": "Cold One Knights",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 3."
        },
        {
          "id": "r4-harpies",
          "title": "Harpies",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 4."
        },
        {
          "id": "r5-war-hydra",
          "title": "War Hydra",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 5."
        },
        {
          "id": "r6-bolt-thrower",
          "title": "Bolt Thrower",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 6."
        },
        {
          "id": "r7-general",
          "title": "General",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 7."
        },
        {
          "id": "r8-manticore",
          "title": "Manticore",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 8."
        },
        {
          "id": "r9-cauldron-of-blood",
          "title": "Cauldron of Blood",
          "summary": "See Warmaster Revolution Armies, p. 38, rule 9."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "cauldron-of-blood",
          "max": 1
        },
        {
          "kind": "requires",
          "unit": "cauldron-of-blood",
          "anyOf": [
            "witch-elves"
          ]
        }
      ]
    },
    {
      "id": "dogs-of-war",
      "name": "Dogs of War",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 49
      },
      "units": [
        {
          "id": "pikemen",
          "name": "Pikemen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 50,
          "min": 2,
          "max": null,
          "rules": [
            "r1-pikemen"
          ]
        },
        {
          "id": "crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": 2,
          "max": null
        },
        {
          "id": "handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 2,
          "rules": [
            "r2-handgunners"
          ]
        },
        {
          "id": "swordsmen",
          "name": "Swordsmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": 4
        },
        {
          "id": "ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 1,
          "rules": [
            "r3-ogres"
          ]
        },
        {
          "id": "dwarfs",
          "name": "Dwarfs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2
        },
        {
          "id": "marauders",
          "name": "Marauders",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2
        },
        {
          "id": "light-cavalry",
          "name": "Light Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 4,
          "rules": [
            "r4-light-cavalry"
          ]
        },
        {
          "id": "knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2
        },
        {
          "id": "galloper-guns",
          "name": "Galloper Guns",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+ bounce",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r5-galloper-guns"
          ]
        },
        {
          "id": "giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r6-giants"
          ]
        },
        {
          "id": "birdmen",
          "name": "Birdmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r7-birdmen"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "paymaster",
          "name": "Paymaster",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r8-paymaster-pay-wagon"
          ]
        },
        {
          "id": "wizard",
          "name": "Wizard",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "griffon",
          "name": "Griffon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "paymaster",
              "wizard"
            ]
          },
          "rules": [
            "r9-griffon"
          ]
        },
        {
          "id": "pay-wagon",
          "name": "Pay Wagon",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "paymaster"
            ]
          },
          "rules": [
            "r8-paymaster-pay-wagon"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-pikemen",
          "title": "Pikemen",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 1."
        },
        {
          "id": "r2-handgunners",
          "title": "Handgunners",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 2."
        },
        {
          "id": "r3-ogres",
          "title": "Ogres",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 3."
        },
        {
          "id": "r4-light-cavalry",
          "title": "Light Cavalry",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 4."
        },
        {
          "id": "r5-galloper-guns",
          "title": "Galloper Guns",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 5."
        },
        {
          "id": "r6-giants",
          "title": "Giants",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 6."
        },
        {
          "id": "r7-birdmen",
          "title": "Birdmen",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 7."
        },
        {
          "id": "r8-paymaster-pay-wagon",
          "title": "Paymaster, Pay Wagon",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 8."
        },
        {
          "id": "r9-griffon",
          "title": "Griffon",
          "summary": "See Warmaster Revolution Armies, p. 50, rule 9."
        }
      ]
    },
    {
      "id": "dwarfs",
      "name": "Dwarfs",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 22
      },
      "units": [
        {
          "id": "warriors",
          "name": "Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 2,
          "max": null
        },
        {
          "id": "miners",
          "name": "Miners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2
        },
        {
          "id": "handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": null,
          "rules": [
            "r1-handgunners"
          ]
        },
        {
          "id": "rangers",
          "name": "Rangers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r2-rangers"
          ]
        },
        {
          "id": "troll-slayers",
          "name": "Troll Slayers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 2,
          "rules": [
            "r3-troll-slayers"
          ]
        },
        {
          "id": "cannon",
          "name": "Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+bounce",
          "hits": 2,
          "armour": 6,
          "command": null,
          "unitSize": "2",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r4-cannons"
          ]
        },
        {
          "id": "flame-cannon",
          "name": "Flame Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2D6",
          "hits": 2,
          "armour": 6,
          "command": null,
          "unitSize": "1",
          "points": 50,
          "min": null,
          "max": 1,
          "rules": [
            "r5-flame-cannon"
          ]
        },
        {
          "id": "gyrocopter",
          "name": "Gyrocopter",
          "kind": "troop",
          "type": "machine",
          "attacks": "1/3",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 75,
          "min": null,
          "max": 1,
          "rules": [
            "r6-gyrocopter"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 155,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r7-hero"
          ]
        },
        {
          "id": "runesmith",
          "name": "Runesmith",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r8-runesmith"
          ]
        },
        {
          "id": "anvil",
          "name": "Anvil",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 30,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "runesmith"
            ]
          },
          "rules": [
            "r9-anvil"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-handgunners",
          "title": "Handgunners",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 1."
        },
        {
          "id": "r2-rangers",
          "title": "Rangers",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 2."
        },
        {
          "id": "r3-troll-slayers",
          "title": "Troll Slayers",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 3."
        },
        {
          "id": "r4-cannons",
          "title": "Cannons",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 4."
        },
        {
          "id": "r5-flame-cannon",
          "title": "Flame Cannon",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 5."
        },
        {
          "id": "r6-gyrocopter",
          "title": "Gyrocopter",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 6."
        },
        {
          "id": "r7-hero",
          "title": "Hero",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 7."
        },
        {
          "id": "r8-runesmith",
          "title": "Runesmith",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 8."
        },
        {
          "id": "r9-anvil",
          "title": "Anvil",
          "summary": "See Warmaster Revolution Armies, p. 23, rule 9."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "anvil",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "handgunners",
          "countsTowardMinOf": "warriors",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "empire",
      "name": "Empire",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 6
      },
      "units": [
        {
          "id": "halberdiers",
          "name": "Halberdiers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": 2,
          "max": null
        },
        {
          "id": "handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 3,
          "rules": [
            "handgunners"
          ]
        },
        {
          "id": "flagellants",
          "name": "Flagellants",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "flagellants"
          ]
        },
        {
          "id": "skirmishers",
          "name": "Skirmishers",
          "kind": "addon",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 20,
          "min": null,
          "max": null,
          "attach": {
            "types": [
              "infantry"
            ],
            "excludeUnits": [
              "flagellants"
            ]
          },
          "rules": [
            "skirmishers"
          ],
          "notes": "Armour is the same as the parent unit."
        },
        {
          "id": "knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": null
        },
        {
          "id": "pistoliers",
          "name": "Pistoliers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 4,
          "rules": [
            "pistoliers"
          ]
        },
        {
          "id": "helblaster",
          "name": "Helblaster",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/8-4-2",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 50,
          "min": null,
          "max": 1,
          "rules": [
            "helblaster"
          ]
        },
        {
          "id": "cannon",
          "name": "Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+ bounce",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 85,
          "min": null,
          "max": 1
        },
        {
          "id": "steam-tank",
          "name": "Steam Tank",
          "kind": "troop",
          "type": "machine",
          "attacks": "3/3",
          "hits": 4,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 130,
          "min": null,
          "max": 1,
          "rules": [
            "steam-tank"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "wizard",
          "name": "Wizard",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "griffon",
          "name": "Griffon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "wizard"
            ]
          },
          "rules": [
            "griffon"
          ]
        },
        {
          "id": "war-altar",
          "name": "War Altar",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "wizard"
            ]
          },
          "rules": [
            "war-altar"
          ]
        }
      ],
      "rules": [
        {
          "id": "handgunners",
          "title": "Handgunners",
          "summary": "Enemy armour counts one step worse against their shots (6+ cannot save). One Crossbowmen unit per full 1000 points may be replaced by Handgunners (+10 points) and still counts for the Crossbowmen minimum."
        },
        {
          "id": "flagellants",
          "title": "Flagellants",
          "summary": "Always charge if able, cannot be given orders instead, never evade, are not driven back by shooting, must pursue/advance after victory, and ignore the terror penalty."
        },
        {
          "id": "skirmishers",
          "title": "Skirmishers",
          "summary": "Not deployed on their own: any infantry unit except Flagellants may add one Skirmisher stand (unit becomes 4 stands). Same armour as the parent unit; their casualties never cause command penalties and never cause irregular formation."
        },
        {
          "id": "pistoliers",
          "title": "Pistoliers",
          "summary": "Shooting range only 15 cm, but 360° vision for evading and shooting (still needs front-edge line of sight to charge)."
        },
        {
          "id": "helblaster",
          "title": "Helblaster",
          "summary": "Range 30 cm, attacks fall with distance (8 / 4 / 2 at 1-10 / 11-20 / 21-30 cm). Targets count armour one worse. Rolled 1s cause fizzle, misfire or explosion."
        },
        {
          "id": "steam-tank",
          "title": "Steam Tank",
          "summary": "Moves 20 cm, always its own unit and order, 360° vision, range 30 cm, enemy armour one worse versus it, always counts as defended, cannot be driven back or routed by shooting. A double six on an order triggers the Malfunction chart."
        },
        {
          "id": "griffon",
          "title": "Griffon",
          "summary": "General, Wizard or Hero may ride one: movement 100 cm, +2 Attacks, the unit causes terror."
        },
        {
          "id": "war-altar",
          "title": "War Altar",
          "summary": "Wizard only; movement drops to 30 cm, +2 Attacks, once per battle +1 to a casting roll. Only one War Altar per army, and only if the army has at least one Flagellants unit."
        }
      ],
      "constraints": [
        {
          "kind": "requires",
          "unit": "war-altar",
          "anyOf": [
            "flagellants"
          ]
        },
        {
          "kind": "absoluteMax",
          "unit": "war-altar",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "handgunners",
          "countsTowardMinOf": "crossbowmen",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "goblins",
      "name": "Goblins",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 59
      },
      "units": [
        {
          "id": "goblins",
          "name": "Goblins",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 4,
          "max": null,
          "rules": [
            "r1-goblins"
          ]
        },
        {
          "id": "squig-herd",
          "name": "Squig Herd",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": null
        },
        {
          "id": "trolls",
          "name": "Trolls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 4,
          "rules": [
            "r2-trolls"
          ]
        },
        {
          "id": "wolf-riders",
          "name": "Wolf Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null,
          "rules": [
            "r3-wolf-riders"
          ]
        },
        {
          "id": "wolf-chariots",
          "name": "Wolf Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 4
        },
        {
          "id": "pump-wagon",
          "name": "Pump Wagon",
          "kind": "troop",
          "type": "chariot",
          "attacks": "D6",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 50,
          "min": null,
          "max": 2,
          "rules": [
            "r4-pump-wagon"
          ]
        },
        {
          "id": "giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r5-giant"
          ]
        },
        {
          "id": "doom-diver",
          "name": "Doom Diver",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r6-doom-diver"
          ]
        },
        {
          "id": "spear-chukka",
          "name": "Spear Chukka",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2 + skewer",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 2,
          "rules": [
            "r7-spear-chukka"
          ]
        },
        {
          "id": "goblin-warboss",
          "name": "Goblin Warboss",
          "kind": "character",
          "type": "general",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": 1,
          "max": 1
        },
        {
          "id": "goblin-hero",
          "name": "Goblin Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 4
        },
        {
          "id": "goblin-shaman",
          "name": "Goblin Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 2
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "goblin-warboss",
              "goblin-hero",
              "goblin-shaman"
            ]
          },
          "rules": [
            "r8-wolf-chariot"
          ]
        },
        {
          "id": "wyvern",
          "name": "Wyvern",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "goblin-warboss",
              "goblin-hero",
              "goblin-shaman"
            ]
          },
          "rules": [
            "r9-wyvern"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-goblins",
          "title": "Goblins",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 1."
        },
        {
          "id": "r2-trolls",
          "title": "Trolls",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 2."
        },
        {
          "id": "r3-wolf-riders",
          "title": "Wolf Riders",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 3."
        },
        {
          "id": "r4-pump-wagon",
          "title": "Pump Wagon",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 4."
        },
        {
          "id": "r5-giant",
          "title": "Giant",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 5."
        },
        {
          "id": "r6-doom-diver",
          "title": "Doom Diver",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 6."
        },
        {
          "id": "r7-spear-chukka",
          "title": "Spear Chukka",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 7."
        },
        {
          "id": "r8-wolf-chariot",
          "title": "Wolf Chariot",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 8."
        },
        {
          "id": "r9-wyvern",
          "title": "Wyvern",
          "summary": "See Warmaster Revolution Armies, p. 60, rule 9."
        }
      ],
      "minCredits": [
        {
          "unit": "squig-herd",
          "countsTowardMinOf": "goblins",
          "perThousand": 2
        }
      ]
    },
    {
      "id": "high-elves",
      "name": "High Elves",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 19
      },
      "units": [
        {
          "id": "spearmen",
          "name": "Spearmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "archers",
          "name": "Archers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 1,
          "max": null,
          "rules": [
            "r1-archers"
          ]
        },
        {
          "id": "silver-helms",
          "name": "Silver Helms",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3
        },
        {
          "id": "reavers",
          "name": "Reavers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 3
        },
        {
          "id": "chariots",
          "name": "Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 3
        },
        {
          "id": "giant-eagles",
          "name": "Giant Eagles",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "r2-giant-eagles"
          ]
        },
        {
          "id": "dragon-rider",
          "name": "Dragon Rider",
          "kind": "troop",
          "type": "monster",
          "attacks": "6/3",
          "hits": 6,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 270,
          "min": null,
          "max": 1,
          "rules": [
            "r3-dragons"
          ]
        },
        {
          "id": "elven-bolt-thrower",
          "name": "Elven Bolt Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 55,
          "min": null,
          "max": 1,
          "rules": [
            "r4-elven-bolt-thrower"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 180,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "mage",
          "name": "Mage",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r5-wizard"
          ]
        },
        {
          "id": "giant-eagle",
          "name": "Giant Eagle",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "mage"
            ]
          },
          "rules": [
            "r6-giant-eagle-mount"
          ]
        },
        {
          "id": "dragon",
          "name": "Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "mage"
            ]
          },
          "rules": [
            "r3-dragons"
          ]
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "mage"
            ]
          },
          "rules": [
            "r7-chariot-mount"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-archers",
          "title": "Archers",
          "summary": "See Warmaster Revolution Armies, p. 20, rule 1."
        },
        {
          "id": "r2-giant-eagles",
          "title": "Giant Eagles",
          "summary": "See Warmaster Revolution Armies, p. 20, rule 2."
        },
        {
          "id": "r3-dragons",
          "title": "Dragons",
          "summary": "See Warmaster Revolution Armies, p. 20, rule 3."
        },
        {
          "id": "r4-elven-bolt-thrower",
          "title": "Elven Bolt Thrower",
          "summary": "See Warmaster Revolution Armies, p. 20, rule 4."
        },
        {
          "id": "r5-wizard",
          "title": "Wizard",
          "summary": "See Warmaster Revolution Armies, p. 20, rule 5."
        },
        {
          "id": "r6-giant-eagle-mount",
          "title": "Giant Eagle Mount",
          "summary": "See Warmaster Revolution Armies, p. 20, rule 6."
        },
        {
          "id": "r7-chariot-mount",
          "title": "Chariot Mount",
          "summary": "See Warmaster Revolution Armies, p. 20, rule 7."
        }
      ]
    },
    {
      "id": "kislev",
      "name": "Kislev",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 34
      },
      "units": [
        {
          "id": "winged-lancers",
          "name": "Winged Lancers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r1-winged-lancers"
          ]
        },
        {
          "id": "horse-archers",
          "name": "Horse Archers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": 2,
          "max": null,
          "rules": [
            "r2-horse-archers-cossacks"
          ]
        },
        {
          "id": "cossacks",
          "name": "Cossacks",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 2,
          "rules": [
            "r2-horse-archers-cossacks"
          ]
        },
        {
          "id": "bowmen",
          "name": "Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null,
          "rules": [
            "r3-bowmen"
          ]
        },
        {
          "id": "red-guard",
          "name": "Red Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r4-red-guard"
          ]
        },
        {
          "id": "axemen",
          "name": "Axemen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "bears",
          "name": "Bears",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r5-bears"
          ]
        },
        {
          "id": "war-wagon",
          "name": "War Wagon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "4/4",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r6-war-wagon"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "shaman",
          "name": "Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "bear",
          "name": "Bear",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "hero",
              "shaman"
            ]
          },
          "rules": [
            "r7-bear-mount"
          ]
        },
        {
          "id": "yozhin",
          "name": "Yozhin",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 40,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "shaman"
            ]
          },
          "rules": [
            "r8-yozhin"
          ]
        },
        {
          "id": "tzarina",
          "name": "Tzarina",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 25,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general"
            ]
          },
          "rules": [
            "r9-tzarina"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-winged-lancers",
          "title": "Winged Lancers",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 1."
        },
        {
          "id": "r2-horse-archers-cossacks",
          "title": "Horse Archers, Cossacks",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 2."
        },
        {
          "id": "r3-bowmen",
          "title": "Bowmen",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 3."
        },
        {
          "id": "r4-red-guard",
          "title": "Red Guard",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 4."
        },
        {
          "id": "r5-bears",
          "title": "Bears",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 5."
        },
        {
          "id": "r6-war-wagon",
          "title": "War Wagon",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 6."
        },
        {
          "id": "r7-bear-mount",
          "title": "Bear Mount",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 7."
        },
        {
          "id": "r8-yozhin",
          "title": "Yozhin",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 8."
        },
        {
          "id": "r9-tzarina",
          "title": "Tzarina",
          "summary": "See Warmaster Revolution Armies, p. 35, rule 9."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "yozhin",
          "max": 1
        }
      ],
      "minCredits": [
        {
          "unit": "bowmen",
          "countsTowardMinOf": "axemen",
          "perThousand": 1
        }
      ]
    },
    {
      "id": "lizardmen",
      "name": "Lizardmen",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 28
      },
      "units": [
        {
          "id": "skinks",
          "name": "Skinks",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 35,
          "min": 2,
          "max": null,
          "rules": [
            "r1-skinks"
          ]
        },
        {
          "id": "saurus",
          "name": "Saurus",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": 2,
          "max": null,
          "rules": [
            "r2-reptilian"
          ]
        },
        {
          "id": "temple-guard",
          "name": "Temple Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r2-reptilian"
          ]
        },
        {
          "id": "salamander",
          "name": "Salamander",
          "kind": "addon",
          "type": "infantry",
          "attacks": "2/2",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 20,
          "min": null,
          "max": 2,
          "attach": {
            "units": [
              "skinks"
            ]
          },
          "rules": [
            "r3-salamander"
          ]
        },
        {
          "id": "kroxigor",
          "name": "Kroxigor",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 135,
          "min": null,
          "max": 2,
          "rules": [
            "r2-reptilian"
          ]
        },
        {
          "id": "cold-one-riders",
          "name": "Cold One Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 2,
          "rules": [
            "r2-reptilian"
          ]
        },
        {
          "id": "terradons",
          "name": "Terradons",
          "kind": "troop",
          "type": "monster",
          "attacks": "2/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r4-terradon"
          ]
        },
        {
          "id": "stegadon",
          "name": "Stegadon",
          "kind": "troop",
          "type": "monster",
          "attacks": "10/3",
          "hits": 10,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 225,
          "min": null,
          "max": 1,
          "rules": [
            "r5-stegadon"
          ]
        },
        {
          "id": "slann-mage-palanquin",
          "name": "Slann Mage Palanquin",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 0,
          "unitSize": "1",
          "points": 95,
          "min": 1,
          "max": 1,
          "rules": [
            "r6-slann-mage"
          ]
        },
        {
          "id": "saurus-hero",
          "name": "Saurus Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "skink-hero",
          "name": "Skink Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 70,
          "min": null,
          "max": 3
        },
        {
          "id": "skink-shaman",
          "name": "Skink Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 1
        },
        {
          "id": "stegadon-mount",
          "name": "Stegadon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 90,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "slann-mage-palanquin"
            ]
          },
          "rules": [
            "r7-stegadon-mount"
          ]
        },
        {
          "id": "carnosaur",
          "name": "Carnosaur",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 65,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "saurus-hero"
            ]
          },
          "rules": [
            "r8-carnosaur"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-skinks",
          "title": "Skinks",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 1."
        },
        {
          "id": "r2-reptilian",
          "title": "Reptilian",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 2."
        },
        {
          "id": "r3-salamander",
          "title": "Salamander",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 3."
        },
        {
          "id": "r4-terradon",
          "title": "Terradon",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 4."
        },
        {
          "id": "r5-stegadon",
          "title": "Stegadon",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 5."
        },
        {
          "id": "r6-slann-mage",
          "title": "Slann Mage",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 6."
        },
        {
          "id": "r7-stegadon-mount",
          "title": "Stegadon Mount",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 7."
        },
        {
          "id": "r8-carnosaur",
          "title": "Carnosaur",
          "summary": "See Warmaster Revolution Armies, p. 29, rule 8."
        }
      ]
    },
    {
      "id": "nippon",
      "name": "Nippon",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 81
      },
      "units": [
        {
          "id": "ashigaru",
          "name": "Ashigaru",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 1,
          "max": null
        },
        {
          "id": "ashigaru-bowmen",
          "name": "Ashigaru Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "ashigaru-teppo",
          "name": "Ashigaru Teppo",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 2,
          "rules": [
            "r1-ashigaru-teppo"
          ]
        },
        {
          "id": "samurai",
          "name": "Samurai",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": 2,
          "max": 4,
          "rules": [
            "r2-rule-2"
          ]
        },
        {
          "id": "mikata-ronin-monks",
          "name": "Mikata (Ronin & Monks)",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r3-mikata"
          ]
        },
        {
          "id": "ninja",
          "name": "Ninja",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2,
          "rules": [
            "r4-ninja"
          ]
        },
        {
          "id": "oni",
          "name": "Oni",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r5-temple-daemons"
          ]
        },
        {
          "id": "samurai-cavalry",
          "name": "Samurai Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r2-rule-2"
          ]
        },
        {
          "id": "komainu",
          "name": "Komainu",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 3,
          "rules": [
            "r5-temple-daemons",
            "r6-komainu"
          ]
        },
        {
          "id": "tengu",
          "name": "Tengu",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r5-temple-daemons",
            "r7-tengu"
          ]
        },
        {
          "id": "shogun",
          "name": "Shogun",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1,
          "rules": [
            "r8-shogun"
          ]
        },
        {
          "id": "daimyo",
          "name": "Daimyo",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "shugenja",
          "name": "Shugenja",
          "kind": "character",
          "type": "hero",
          "attacks": "0",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r9-shugenja"
          ]
        },
        {
          "id": "tatsu",
          "name": "Tatsu",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "shogun",
              "daimyo"
            ]
          },
          "rules": [
            "r10-tatsu"
          ]
        },
        {
          "id": "shrine",
          "name": "Shrine",
          "kind": "addon",
          "type": "special-bonus",
          "attacks": "-",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 30,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "shugenja"
            ]
          },
          "rules": [
            "r11-shrine"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-ashigaru-teppo",
          "title": "Ashigaru Teppo",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 1."
        },
        {
          "id": "r2-rule-2",
          "title": "Rule 2",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 2."
        },
        {
          "id": "r3-mikata",
          "title": "Mikata",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 3."
        },
        {
          "id": "r4-ninja",
          "title": "Ninja",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 4."
        },
        {
          "id": "r5-temple-daemons",
          "title": "Temple Daemons",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 5."
        },
        {
          "id": "r6-komainu",
          "title": "Komainu",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 6."
        },
        {
          "id": "r7-tengu",
          "title": "Tengu",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 7."
        },
        {
          "id": "r8-shogun",
          "title": "Shogun",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 8."
        },
        {
          "id": "r9-shugenja",
          "title": "Shugenja",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 9."
        },
        {
          "id": "r10-tatsu",
          "title": "Tatsu",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 10."
        },
        {
          "id": "r11-shrine",
          "title": "Shrine",
          "summary": "See Warmaster Revolution Armies, p. 82, rule 11."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "shrine",
          "max": 1
        }
      ]
    },
    {
      "id": "norse",
      "name": "Norse",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 74
      },
      "units": [
        {
          "id": "bondsmen",
          "name": "Bondsmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "huscarls",
          "name": "Huscarls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": 1,
          "max": 4
        },
        {
          "id": "huntsmen",
          "name": "Huntsmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "berserkers",
          "name": "Berserkers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 1,
          "rules": [
            "r1-berserkers"
          ]
        },
        {
          "id": "ulfwerener",
          "name": "Ulfwerener",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r2-rule-2"
          ]
        },
        {
          "id": "hird-horsemen",
          "name": "Hird Horsemen",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 4
        },
        {
          "id": "storm-giant",
          "name": "Storm Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r3-storm-giant"
          ]
        },
        {
          "id": "war-mammoth",
          "name": "War Mammoth",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 10,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 180,
          "min": null,
          "max": 1,
          "rules": [
            "r4-war-mammoth"
          ]
        },
        {
          "id": "valkyries",
          "name": "Valkyries",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 80,
          "min": null,
          "max": 1,
          "rules": [
            "r5-valkyries"
          ]
        },
        {
          "id": "jarl",
          "name": "Jarl",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "shaman",
          "name": "Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "were-kin",
          "name": "Were Kin",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 40,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "jarl",
              "hero",
              "shaman"
            ]
          },
          "rules": [
            "r6-were-kin"
          ]
        },
        {
          "id": "horn-of-resounding",
          "name": "Horn of Resounding",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 20,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "shaman"
            ]
          },
          "rules": [
            "r7-horn-of-resounding"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-berserkers",
          "title": "Berserkers",
          "summary": "See Warmaster Revolution Armies, p. 75, rule 1."
        },
        {
          "id": "r2-rule-2",
          "title": "Rule 2",
          "summary": "See Warmaster Revolution Armies, p. 75, rule 2."
        },
        {
          "id": "r3-storm-giant",
          "title": "Storm Giant",
          "summary": "See Warmaster Revolution Armies, p. 75, rule 3."
        },
        {
          "id": "r4-war-mammoth",
          "title": "War Mammoth",
          "summary": "See Warmaster Revolution Armies, p. 75, rule 4."
        },
        {
          "id": "r5-valkyries",
          "title": "Valkyries",
          "summary": "See Warmaster Revolution Armies, p. 75, rule 5."
        },
        {
          "id": "r6-were-kin",
          "title": "Were Kin",
          "summary": "See Warmaster Revolution Armies, p. 75, rule 6."
        },
        {
          "id": "r7-horn-of-resounding",
          "title": "Horn of Resounding",
          "summary": "See Warmaster Revolution Armies, p. 75, rule 7."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "horn-of-resounding",
          "max": 1
        }
      ]
    },
    {
      "id": "ogre-kingdoms",
      "name": "Ogre Kingdoms",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 53
      },
      "units": [
        {
          "id": "bull-ogres",
          "name": "Bull Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": 2,
          "max": null,
          "rules": [
            "r1-bull-ogres"
          ]
        },
        {
          "id": "leadbelchers",
          "name": "Leadbelchers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/2",
          "hits": 4,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r2-leadbelchers"
          ]
        },
        {
          "id": "ironguts",
          "name": "Ironguts",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 140,
          "min": null,
          "max": 2
        },
        {
          "id": "yhetees",
          "name": "Yhetees",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r3-yhetees"
          ]
        },
        {
          "id": "gnoblars",
          "name": "Gnoblars",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": null,
          "max": 4,
          "rules": [
            "r4-gnoblars"
          ]
        },
        {
          "id": "gorgers",
          "name": "Gorgers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r5-gorgers"
          ]
        },
        {
          "id": "rhinox-riders",
          "name": "Rhinox Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "5",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 200,
          "min": null,
          "max": 1,
          "rules": [
            "r6-rhinox-riders"
          ]
        },
        {
          "id": "sabretusks",
          "name": "Sabretusks",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 1
        },
        {
          "id": "slave-giant",
          "name": "Slave Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r7-rule-7"
          ]
        },
        {
          "id": "scrap-launcher",
          "name": "Scrap Launcher",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 75,
          "min": null,
          "max": 1,
          "rules": [
            "r8-scrap-launcher"
          ]
        },
        {
          "id": "tyrant",
          "name": "Tyrant",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "bruiser",
          "name": "Bruiser",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "butcher",
          "name": "Butcher",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1
        },
        {
          "id": "bull-rhinox",
          "name": "Bull Rhinox",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 65,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "tyrant",
              "bruiser",
              "butcher"
            ]
          },
          "rules": [
            "r9-bull-rhinox"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-bull-ogres",
          "title": "Bull Ogres",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 1."
        },
        {
          "id": "r2-leadbelchers",
          "title": "Leadbelchers",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 2."
        },
        {
          "id": "r3-yhetees",
          "title": "Yhetees",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 3."
        },
        {
          "id": "r4-gnoblars",
          "title": "Gnoblars",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 4."
        },
        {
          "id": "r5-gorgers",
          "title": "Gorgers",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 5."
        },
        {
          "id": "r6-rhinox-riders",
          "title": "Rhinox Riders",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 6."
        },
        {
          "id": "r7-rule-7",
          "title": "Rule 7",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 7."
        },
        {
          "id": "r8-scrap-launcher",
          "title": "Scrap Launcher",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 8."
        },
        {
          "id": "r9-bull-rhinox",
          "title": "Bull Rhinox",
          "summary": "See Warmaster Revolution Armies, p. 54, rule 9."
        }
      ]
    },
    {
      "id": "orcs",
      "name": "Orcs",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 16
      },
      "units": [
        {
          "id": "orc-warriors",
          "name": "Orc Warriors",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 2,
          "max": null
        },
        {
          "id": "goblins",
          "name": "Goblins",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 2,
          "max": null,
          "rules": [
            "r1-goblins"
          ]
        },
        {
          "id": "black-orcs",
          "name": "Black Orcs",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1
        },
        {
          "id": "trolls",
          "name": "Trolls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3,
          "rules": [
            "r2-trolls"
          ]
        },
        {
          "id": "ogres",
          "name": "Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 105,
          "min": null,
          "max": 1,
          "rules": [
            "r3-ogres"
          ]
        },
        {
          "id": "boar-riders",
          "name": "Boar Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "4",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": null
        },
        {
          "id": "wolf-riders",
          "name": "Wolf Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": null,
          "rules": [
            "r4-wolf-riders"
          ]
        },
        {
          "id": "wolf-chariots",
          "name": "Wolf Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 75,
          "min": null,
          "max": 3
        },
        {
          "id": "giant",
          "name": "Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "8",
          "hits": 8,
          "armour": 5,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r5-giants"
          ]
        },
        {
          "id": "rock-lobber",
          "name": "Rock Lobber",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 75,
          "min": null,
          "max": 1,
          "rules": [
            "r6-rock-lobber"
          ]
        },
        {
          "id": "orc-general",
          "name": "Orc General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 95,
          "min": 1,
          "max": 1,
          "rules": [
            "r7-orc-general"
          ]
        },
        {
          "id": "orc-hero",
          "name": "Orc Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "orc-shaman",
          "name": "Orc Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "goblin-hero",
          "name": "Goblin Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 2
        },
        {
          "id": "goblin-shaman",
          "name": "Goblin Shaman",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 1
        },
        {
          "id": "wyvern",
          "name": "Wyvern",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "orc-general",
              "orc-hero",
              "orc-shaman",
              "goblin-hero",
              "goblin-shaman"
            ]
          },
          "rules": [
            "r8-wyverns"
          ]
        },
        {
          "id": "chariot",
          "name": "Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "orc-general",
              "orc-hero",
              "orc-shaman",
              "goblin-hero",
              "goblin-shaman"
            ]
          },
          "rules": [
            "r9-chariots"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-goblins",
          "title": "Goblins",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 1."
        },
        {
          "id": "r2-trolls",
          "title": "Trolls",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 2."
        },
        {
          "id": "r3-ogres",
          "title": "Ogres",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 3."
        },
        {
          "id": "r4-wolf-riders",
          "title": "Wolf Riders",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 4."
        },
        {
          "id": "r5-giants",
          "title": "Giants",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 5."
        },
        {
          "id": "r6-rock-lobber",
          "title": "Rock Lobber",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 6."
        },
        {
          "id": "r7-orc-general",
          "title": "Orc General",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 7."
        },
        {
          "id": "r8-wyverns",
          "title": "Wyverns",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 8."
        },
        {
          "id": "r9-chariots",
          "title": "Chariots",
          "summary": "See Warmaster Revolution Armies, p. 17, rule 9."
        }
      ]
    },
    {
      "id": "skaven",
      "name": "Skaven",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 25
      },
      "units": [
        {
          "id": "clanrats",
          "name": "Clanrats",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": 2,
          "max": null
        },
        {
          "id": "stormvermin",
          "name": "Stormvermin",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": 2
        },
        {
          "id": "jezzails",
          "name": "Jezzails",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r1-jezzails"
          ]
        },
        {
          "id": "plague-monks",
          "name": "Plague Monks",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 2,
          "rules": [
            "r2-plague-monks"
          ]
        },
        {
          "id": "rat-swarms",
          "name": "Rat Swarms",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 25,
          "min": 2,
          "max": null,
          "rules": [
            "r3-rat-swarms"
          ]
        },
        {
          "id": "gutter-runners",
          "name": "Gutter Runners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 2,
          "rules": [
            "r4-gutter-runners"
          ]
        },
        {
          "id": "rat-ogres",
          "name": "Rat Ogres",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2
        },
        {
          "id": "warp-lightning-cannon",
          "name": "Warp Lightning Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 60,
          "min": null,
          "max": 1,
          "rules": [
            "r5-warp-lightning-cannon"
          ]
        },
        {
          "id": "doom-wheel",
          "name": "Doom Wheel",
          "kind": "troop",
          "type": "machine",
          "attacks": "5",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r6-doom-wheel"
          ]
        },
        {
          "id": "grey-seer",
          "name": "Grey Seer",
          "kind": "character",
          "type": "general",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 130,
          "min": 1,
          "max": 1,
          "rules": [
            "r7-grey-seer"
          ]
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 70,
          "min": null,
          "max": 2
        },
        {
          "id": "warlock",
          "name": "Warlock",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 6,
          "unitSize": "1",
          "points": 30,
          "min": null,
          "max": 1
        },
        {
          "id": "screaming-bell",
          "name": "Screaming Bell",
          "kind": "troop",
          "type": "machine",
          "attacks": "0",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 125,
          "min": null,
          "max": 1,
          "rules": [
            "r8-screaming-bell"
          ]
        },
        {
          "id": "rat-ogre-bodyguard",
          "name": "Rat Ogre Bodyguard",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "grey-seer",
              "hero",
              "warlock"
            ]
          },
          "rules": [
            "r9-rat-ogre-bodyguard"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-jezzails",
          "title": "Jezzails",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 1."
        },
        {
          "id": "r2-plague-monks",
          "title": "Plague Monks",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 2."
        },
        {
          "id": "r3-rat-swarms",
          "title": "Rat Swarms",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 3."
        },
        {
          "id": "r4-gutter-runners",
          "title": "Gutter Runners",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 4."
        },
        {
          "id": "r5-warp-lightning-cannon",
          "title": "Warp Lightning Cannon",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 5."
        },
        {
          "id": "r6-doom-wheel",
          "title": "Doom Wheel",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 6."
        },
        {
          "id": "r7-grey-seer",
          "title": "Grey Seer",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 7."
        },
        {
          "id": "r8-screaming-bell",
          "title": "Screaming Bell",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 8."
        },
        {
          "id": "r9-rat-ogre-bodyguard",
          "title": "Rat Ogre Bodyguard",
          "summary": "See Warmaster Revolution Armies, p. 26, rule 9."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "screaming-bell",
          "max": 1
        }
      ]
    },
    {
      "id": "tomb-kings",
      "name": "Tomb Kings",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 10
      },
      "units": [
        {
          "id": "skeletons",
          "name": "Skeletons",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 2,
          "max": null
        },
        {
          "id": "skeleton-bowmen",
          "name": "Skeleton Bowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": 2,
          "max": null
        },
        {
          "id": "skeleton-cavalry",
          "name": "Skeleton Cavalry",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": null
        },
        {
          "id": "skeletal-chariots",
          "name": "Skeletal Chariots",
          "kind": "troop",
          "type": "chariot",
          "attacks": "3/1",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 3
        },
        {
          "id": "carrion",
          "name": "Carrion",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r1-carrion"
          ]
        },
        {
          "id": "bone-giant",
          "name": "Bone Giant",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 110,
          "min": null,
          "max": 1,
          "rules": [
            "r2-bone-giant"
          ]
        },
        {
          "id": "sphinx",
          "name": "Sphinx",
          "kind": "troop",
          "type": "monster",
          "attacks": "4",
          "hits": 6,
          "armour": 3,
          "command": null,
          "unitSize": "1",
          "points": 135,
          "min": null,
          "max": 1,
          "rules": [
            "r3-sphinx"
          ]
        },
        {
          "id": "skull-chukka",
          "name": "Skull Chukka",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "1",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r4-skull-chukka"
          ]
        },
        {
          "id": "bone-thrower",
          "name": "Bone Thrower",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2 + skewer",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r5-bone-thrower"
          ]
        },
        {
          "id": "tomb-king",
          "name": "Tomb King",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 130,
          "min": 1,
          "max": 1,
          "rules": [
            "r6-tomb-king"
          ]
        },
        {
          "id": "liche-priest",
          "name": "Liche Priest",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 2
        },
        {
          "id": "zombie-dragon",
          "name": "Zombie Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "tomb-king",
              "liche-priest"
            ]
          },
          "rules": [
            "r7-zombie-dragon"
          ]
        },
        {
          "id": "liche-chariot",
          "name": "Liche Chariot",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 5,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "tomb-king",
              "liche-priest"
            ]
          },
          "rules": [
            "r8-liche-chariot"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-carrion",
          "title": "Carrion",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 1."
        },
        {
          "id": "r2-bone-giant",
          "title": "Bone Giant",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 2."
        },
        {
          "id": "r3-sphinx",
          "title": "Sphinx",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 3."
        },
        {
          "id": "r4-skull-chukka",
          "title": "Skull Chukka",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 4."
        },
        {
          "id": "r5-bone-thrower",
          "title": "Bone Thrower",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 5."
        },
        {
          "id": "r6-tomb-king",
          "title": "Tomb King",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 6."
        },
        {
          "id": "r7-zombie-dragon",
          "title": "Zombie Dragon",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 7."
        },
        {
          "id": "r8-liche-chariot",
          "title": "Liche Chariot",
          "summary": "See Warmaster Revolution Armies, p. 11, rule 8."
        }
      ]
    },
    {
      "id": "vampire-counts",
      "name": "Vampire Counts",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 43
      },
      "units": [
        {
          "id": "skeletons",
          "name": "Skeletons",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 30,
          "min": 2,
          "max": null
        },
        {
          "id": "zombies",
          "name": "Zombies",
          "kind": "troop",
          "type": "infantry",
          "attacks": "2",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 35,
          "min": 2,
          "max": null
        },
        {
          "id": "ghouls",
          "name": "Ghouls",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": null
        },
        {
          "id": "grave-guard",
          "name": "Grave Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 4
        },
        {
          "id": "ethereal-host",
          "name": "Ethereal Host",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 4,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 2,
          "rules": [
            "r1-ethereal-host"
          ]
        },
        {
          "id": "black-knights",
          "name": "Black Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 4
        },
        {
          "id": "dire-wolves",
          "name": "Dire Wolves",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "2",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 40,
          "min": null,
          "max": 4,
          "rules": [
            "r2-dire-wolves"
          ]
        },
        {
          "id": "fell-bats",
          "name": "Fell Bats",
          "kind": "troop",
          "type": "monster",
          "attacks": "2",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 1,
          "rules": [
            "r3-fell-bats"
          ]
        },
        {
          "id": "vampire-lord",
          "name": "Vampire Lord",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 150,
          "min": 1,
          "max": 1,
          "rules": [
            "r4-vampire-lords"
          ]
        },
        {
          "id": "vampire",
          "name": "Vampire",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "necromancer",
          "name": "Necromancer",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 45,
          "min": null,
          "max": 1
        },
        {
          "id": "winged-nightmare",
          "name": "Winged Nightmare",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 80,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "vampire-lord",
              "vampire",
              "necromancer"
            ]
          },
          "rules": [
            "r5-winged-nightmare"
          ]
        },
        {
          "id": "black-coach",
          "name": "Black Coach",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 40,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "vampire-lord",
              "vampire"
            ]
          },
          "rules": [
            "r6-black-coach"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-ethereal-host",
          "title": "Ethereal Host",
          "summary": "See Warmaster Revolution Armies, p. 44, rule 1."
        },
        {
          "id": "r2-dire-wolves",
          "title": "Dire Wolves",
          "summary": "See Warmaster Revolution Armies, p. 44, rule 2."
        },
        {
          "id": "r3-fell-bats",
          "title": "Fell Bats",
          "summary": "See Warmaster Revolution Armies, p. 44, rule 3."
        },
        {
          "id": "r4-vampire-lords",
          "title": "Vampire Lords",
          "summary": "See Warmaster Revolution Armies, p. 44, rule 4."
        },
        {
          "id": "r5-winged-nightmare",
          "title": "Winged Nightmare",
          "summary": "See Warmaster Revolution Armies, p. 44, rule 5."
        },
        {
          "id": "r6-black-coach",
          "title": "Black Coach",
          "summary": "See Warmaster Revolution Armies, p. 44, rule 6."
        }
      ]
    },
    {
      "id": "witch-hunters",
      "name": "Witch Hunters",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 62
      },
      "units": [
        {
          "id": "zealots",
          "name": "Zealots",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 35,
          "min": 3,
          "max": null,
          "rules": [
            "r1-zealots"
          ]
        },
        {
          "id": "halberdiers",
          "name": "Halberdiers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 45,
          "min": null,
          "max": 4
        },
        {
          "id": "crossbowmen",
          "name": "Crossbowmen",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 55,
          "min": null,
          "max": 2
        },
        {
          "id": "handgunners",
          "name": "Handgunners",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": null,
          "max": 4,
          "rules": [
            "r2-handgunners"
          ]
        },
        {
          "id": "flagellants",
          "name": "Flagellants",
          "kind": "troop",
          "type": "infantry",
          "attacks": "5",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 70,
          "min": null,
          "max": 4,
          "rules": [
            "r3-flagellants"
          ]
        },
        {
          "id": "warhounds",
          "name": "Warhounds",
          "kind": "addon",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 20,
          "min": null,
          "max": null,
          "attach": {
            "types": [
              "infantry"
            ],
            "excludeUnits": [
              "warhounds"
            ]
          },
          "rules": [
            "r4-warhounds"
          ]
        },
        {
          "id": "knights",
          "name": "Knights",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 4,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 1
        },
        {
          "id": "pistoliers",
          "name": "Pistoliers",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 95,
          "min": null,
          "max": 1,
          "rules": [
            "r5-pistoliers"
          ]
        },
        {
          "id": "cannon",
          "name": "Cannon",
          "kind": "troop",
          "type": "artillery",
          "attacks": "1/2+ bounce",
          "hits": 2,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r6-cannons"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 9,
          "unitSize": "1",
          "points": 125,
          "min": 1,
          "max": 1
        },
        {
          "id": "hero",
          "name": "Hero",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 2
        },
        {
          "id": "warrior-priest",
          "name": "Warrior Priest",
          "kind": "character",
          "type": "wizard",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 7,
          "unitSize": "1",
          "points": 55,
          "min": null,
          "max": 1
        },
        {
          "id": "war-altar",
          "name": "War Altar",
          "kind": "mount",
          "type": "chariot-mount",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "warrior-priest"
            ]
          },
          "rules": [
            "r7-war-altar"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-zealots",
          "title": "Zealots",
          "summary": "See Warmaster Revolution Armies, p. 63, rule 1."
        },
        {
          "id": "r2-handgunners",
          "title": "Handgunners",
          "summary": "See Warmaster Revolution Armies, p. 63, rule 2."
        },
        {
          "id": "r3-flagellants",
          "title": "Flagellants",
          "summary": "See Warmaster Revolution Armies, p. 63, rule 3."
        },
        {
          "id": "r4-warhounds",
          "title": "Warhounds",
          "summary": "See Warmaster Revolution Armies, p. 63, rule 4."
        },
        {
          "id": "r5-pistoliers",
          "title": "Pistoliers",
          "summary": "See Warmaster Revolution Armies, p. 63, rule 5."
        },
        {
          "id": "r6-cannons",
          "title": "Cannons",
          "summary": "See Warmaster Revolution Armies, p. 63, rule 6."
        },
        {
          "id": "r7-war-altar",
          "title": "War Altar",
          "summary": "See Warmaster Revolution Armies, p. 63, rule 7."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "war-altar",
          "max": 1
        },
        {
          "kind": "requires",
          "unit": "war-altar",
          "anyOf": [
            "flagellants"
          ]
        }
      ]
    },
    {
      "id": "wood-elves",
      "name": "Wood Elves",
      "source": {
        "book": "Warmaster Revolution Armies",
        "version": "2.26",
        "page": 68
      },
      "units": [
        {
          "id": "glade-guard",
          "name": "Glade Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3/1",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "3",
          "points": 65,
          "min": 2,
          "max": 4,
          "rules": [
            "r1-glade-guard"
          ]
        },
        {
          "id": "eternal-guard",
          "name": "Eternal Guard",
          "kind": "troop",
          "type": "infantry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": null,
          "max": 3
        },
        {
          "id": "wardancers",
          "name": "Wardancers",
          "kind": "addon",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "+1",
          "points": 25,
          "min": null,
          "max": 4,
          "attach": {
            "units": [
              "glade-guard",
              "eternal-guard"
            ]
          },
          "rules": [
            "r2-wardancers"
          ],
          "notes": "Table prints armour as '0 or 5+'; modelled as no armour. Added to a Glade Guard or Eternal Guard unit."
        },
        {
          "id": "waywatchers",
          "name": "Waywatchers",
          "kind": "troop",
          "type": "infantry",
          "attacks": "1/2",
          "hits": 3,
          "armour": null,
          "command": null,
          "unitSize": "2",
          "points": 60,
          "min": null,
          "max": 1,
          "rules": [
            "r3-waywatchers"
          ]
        },
        {
          "id": "dryads",
          "name": "Dryads",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 60,
          "min": 1,
          "max": null,
          "rules": [
            "r4-forest-spirits"
          ]
        },
        {
          "id": "treekin",
          "name": "Treekin",
          "kind": "troop",
          "type": "infantry",
          "attacks": "4",
          "hits": 4,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r4-forest-spirits"
          ]
        },
        {
          "id": "glade-riders",
          "name": "Glade Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 90,
          "min": null,
          "max": 3
        },
        {
          "id": "wild-riders",
          "name": "Wild Riders",
          "kind": "troop",
          "type": "cavalry",
          "attacks": "3",
          "hits": 3,
          "armour": 5,
          "command": null,
          "unitSize": "3",
          "points": 110,
          "min": null,
          "max": 2,
          "rules": [
            "r4-forest-spirits",
            "r5-wild-riders"
          ]
        },
        {
          "id": "warhawk-riders",
          "name": "Warhawk Riders",
          "kind": "troop",
          "type": "monster",
          "attacks": "2/1",
          "hits": 3,
          "armour": 6,
          "command": null,
          "unitSize": "3",
          "points": 85,
          "min": null,
          "max": 1,
          "rules": [
            "r6-warhawk-riders"
          ]
        },
        {
          "id": "treeman",
          "name": "Treeman",
          "kind": "troop",
          "type": "monster",
          "attacks": "6",
          "hits": 4,
          "armour": 4,
          "command": null,
          "unitSize": "1",
          "points": 130,
          "min": null,
          "max": 1,
          "rules": [
            "r4-forest-spirits",
            "r7-treeman"
          ]
        },
        {
          "id": "general",
          "name": "General",
          "kind": "character",
          "type": "general",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 10,
          "unitSize": "1",
          "points": 155,
          "min": 1,
          "max": 1
        },
        {
          "id": "noble",
          "name": "Noble",
          "kind": "character",
          "type": "hero",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "treeman-ancient",
          "name": "Treeman Ancient",
          "kind": "character",
          "type": "hero",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 130,
          "min": null,
          "max": 1,
          "rules": [
            "r8-treeman-ancient"
          ]
        },
        {
          "id": "branchwraith",
          "name": "Branchwraith",
          "kind": "character",
          "type": "hero",
          "attacks": "+2",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 90,
          "min": null,
          "max": 1,
          "rules": [
            "r9-branchwraith"
          ]
        },
        {
          "id": "spellweaver",
          "name": "Spellweaver",
          "kind": "character",
          "type": "wizard",
          "attacks": "+0",
          "hits": null,
          "armour": null,
          "command": 8,
          "unitSize": "1",
          "points": 80,
          "min": null,
          "max": 1
        },
        {
          "id": "giant-stag",
          "name": "Giant Stag",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 10,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "noble",
              "spellweaver"
            ]
          },
          "rules": [
            "r10-rule-10"
          ]
        },
        {
          "id": "unicorn",
          "name": "Unicorn",
          "kind": "mount",
          "type": "special-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "spellweaver"
            ]
          },
          "rules": [
            "r11-unicorn"
          ]
        },
        {
          "id": "warhawk",
          "name": "Warhawk",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+1",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 15,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "noble",
              "spellweaver"
            ]
          },
          "rules": [
            "r12-warhawk"
          ]
        },
        {
          "id": "forest-dragon",
          "name": "Forest Dragon",
          "kind": "mount",
          "type": "monstrous-mount",
          "attacks": "+3",
          "hits": null,
          "armour": null,
          "command": null,
          "unitSize": "-",
          "points": 100,
          "min": null,
          "max": 1,
          "attach": {
            "units": [
              "general",
              "noble",
              "spellweaver"
            ]
          },
          "rules": [
            "r13-forest-dragon"
          ]
        }
      ],
      "rules": [
        {
          "id": "r1-glade-guard",
          "title": "Glade Guard",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 1."
        },
        {
          "id": "r2-wardancers",
          "title": "Wardancers",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 2."
        },
        {
          "id": "r3-waywatchers",
          "title": "Waywatchers",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 3."
        },
        {
          "id": "r4-forest-spirits",
          "title": "Forest Spirits",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 4."
        },
        {
          "id": "r5-wild-riders",
          "title": "Wild Riders",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 5."
        },
        {
          "id": "r6-warhawk-riders",
          "title": "Warhawk Riders",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 6."
        },
        {
          "id": "r7-treeman",
          "title": "Treeman",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 7."
        },
        {
          "id": "r8-treeman-ancient",
          "title": "Treeman Ancient",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 8."
        },
        {
          "id": "r9-branchwraith",
          "title": "Branchwraith",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 9."
        },
        {
          "id": "r10-rule-10",
          "title": "Rule 10",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 10."
        },
        {
          "id": "r11-unicorn",
          "title": "Unicorn",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 11."
        },
        {
          "id": "r12-warhawk",
          "title": "Warhawk",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 12."
        },
        {
          "id": "r13-forest-dragon",
          "title": "Forest Dragon",
          "summary": "See Warmaster Revolution Armies, p. 69, rule 13."
        }
      ],
      "constraints": [
        {
          "kind": "absoluteMax",
          "unit": "unicorn",
          "max": 1
        }
      ]
    }
  ],
  "regiments": {
    "source": {
      "book": "Warmaster Revolution Armies",
      "version": "2.26",
      "page": 84
    },
    "maxPerThousand": 1,
    "units": [
      {
        "id": "pirazzos-lost-legion",
        "name": "Pirazzo's Lost Legion",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [
          "tichi-huichis-raiders"
        ],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "alcatani-fellowship",
        "name": "Alcatani Fellowship",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 60,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "riccos-republican-guard",
        "name": "Ricco's Republican Guard",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 75,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "leopolds-leopard-company",
        "name": "Leopold's Leopard Company",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 60,
        "min": null,
        "max": 1,
        "rules": [
          "pikemen"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "marksmen-of-miragliano",
        "name": "Marksmen of Miragliano",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 3,
        "armour": null,
        "command": null,
        "unitSize": "3",
        "points": 65,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited shooting infantry type; if the army has none, hiring restricts nothing."
      },
      {
        "id": "braganzas-besiegers",
        "name": "Braganza's Besiegers",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 90,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "lumpin-croops-cocks",
        "name": "Lumpin Croop's Cocks",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 3,
        "armour": null,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "rules": [
          "dense-terrain"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited shooting infantry type; if the army has none, hiring restricts nothing."
      },
      {
        "id": "vesperos-vendetta",
        "name": "Vespero's Vendetta",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 3,
        "armour": null,
        "command": null,
        "unitSize": "3",
        "points": 60,
        "min": null,
        "max": 1,
        "rules": [
          "throwing-weapons"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Hiring restricts no other units."
      },
      {
        "id": "the-cursed-company",
        "name": "The Cursed Company",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "rules": [
          "undead"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "wood-elves"
        ],
        "incompatibleWith": [
          "the-witch-hunters"
        ],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing."
      },
      {
        "id": "mengils-manflyers",
        "name": "Mengil's Manflyers",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/2",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "repeating-crossbows"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "empire",
          "goblins",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [
          "asarnil-the-dragonlord",
          "gotrek-and-felix",
          "long-drongs-slayer-pirates"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "dwarfs"
          }
        ],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "anakondas-amazons",
        "name": "Anakonda's Amazons",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 75,
        "min": null,
        "max": 1,
        "rules": [
          "throwing-weapons"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Hiring restricts no other units."
      },
      {
        "id": "bearmen-of-urslo",
        "name": "Bearmen of Urslo",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "kislev",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "rugluds-armoured-orcs",
        "name": "Ruglud's Armoured Orcs",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 3,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 90,
        "min": null,
        "max": 1,
        "alliedWith": [
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dogs-of-war",
          "goblins",
          "kislev",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [
          "gotrek-and-felix",
          "long-drongs-slayer-pirates"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "dwarfs"
          }
        ],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "long-drongs-slayer-pirates",
        "name": "Long Drong's Slayer Pirates",
        "kind": "troop",
        "type": "infantry",
        "attacks": "3/1",
        "hits": 4,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 120,
        "min": null,
        "max": 1,
        "rules": [
          "pistols"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "cathay",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters"
        ],
        "incompatibleWith": [
          "asarnil-the-dragonlord",
          "mengils-manflyers",
          "oglah-khans-wolfboyz",
          "rugluds-armoured-orcs"
        ],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "golgfags-mercenary-ogres",
        "name": "Golgfag's Mercenary Ogres",
        "kind": "troop",
        "type": "infantry",
        "attacks": "4",
        "hits": 4,
        "armour": 5,
        "command": null,
        "unitSize": "3",
        "points": 115,
        "min": null,
        "max": 1,
        "rules": [
          "ogres"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited infantry type; if the army has none, hiring restricts nothing. In a Tomb Kings army it counts as one monster unit."
      },
      {
        "id": "volands-venators",
        "name": "Voland's Venators",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "3",
        "hits": 3,
        "armour": 4,
        "command": null,
        "unitSize": "3",
        "points": 120,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited cavalry or chariot type. Counts as one Rangers unit in a Dwarfs army and one Gutter Runners unit in a Skaven army."
      },
      {
        "id": "al-muktars-desert-dogs",
        "name": "Al Muktar's Desert Dogs",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "3/1",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "light-cavalry"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "beastmen",
          "bretonnia",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "dwarfs",
          "goblins",
          "high-elves",
          "kislev",
          "lizardmen",
          "nippon",
          "norse",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "vampire-counts",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value limited cavalry or chariot type. Counts as one Rangers unit in a Dwarfs army and one Gutter Runners unit in a Skaven army."
      },
      {
        "id": "oglah-khans-wolfboyz",
        "name": "Oglah Khan's Wolfboyz",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "2/1",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 70,
        "min": null,
        "max": 1,
        "rules": [
          "light-cavalry"
        ],
        "alliedWith": [
          "beastmen",
          "cathay",
          "chaos",
          "chaos-dwarfs",
          "daemons",
          "dark-elves",
          "dogs-of-war",
          "goblins",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "vampire-counts"
        ],
        "incompatibleWith": [
          "gotrek-and-felix",
          "long-drongs-slayer-pirates"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "dwarfs"
          }
        ],
        "countsAs": "Counts as one unit of the army's highest-point-value limited cavalry or chariot type. Counts as one Gutter Runners unit in a Skaven army."
      },
      {
        "id": "tichi-huichis-raiders",
        "name": "Tichi-Huichi's Raiders",
        "kind": "troop",
        "type": "cavalry",
        "attacks": "3/1",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 85,
        "min": null,
        "max": 1,
        "rules": [
          "light-cavalry"
        ],
        "alliedWith": [
          "albion",
          "araby",
          "cathay",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "high-elves",
          "kislev",
          "lizardmen",
          "ogre-kingdoms",
          "tomb-kings",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [
          "pirazzos-lost-legion"
        ],
        "countsAs": "Counts as one unit of the army's highest-point-value limited cavalry or chariot type. Counts as one Rangers unit in a Dwarfs army."
      },
      {
        "id": "birdmen-of-catrazza",
        "name": "Birdmen of Catrazza",
        "kind": "troop",
        "type": "infantry",
        "attacks": "2/1",
        "hits": 3,
        "armour": 6,
        "command": null,
        "unitSize": "3",
        "points": 95,
        "min": null,
        "max": 1,
        "rules": [
          "birdmen"
        ],
        "alliedWith": [
          "araby",
          "bretonnia",
          "dogs-of-war",
          "high-elves",
          "nippon",
          "norse"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one flying unit of three stands."
      },
      {
        "id": "bronzinos-galloper-guns",
        "name": "Bronzino's Galloper Guns",
        "kind": "troop",
        "type": "artillery",
        "attacks": "1/2 + bounce",
        "hits": 2,
        "armour": null,
        "command": null,
        "unitSize": "2",
        "points": 95,
        "min": null,
        "max": 1,
        "rules": [
          "galloper-guns"
        ],
        "alliedWith": [
          "bretonnia",
          "cathay",
          "chaos-dwarfs",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "goblins",
          "kislev",
          "ogre-kingdoms",
          "orcs",
          "skaven",
          "tomb-kings",
          "witch-hunters"
        ],
        "incompatibleWith": [],
        "countsAs": "Counts as one unit of the army's highest-point-value artillery type."
      },
      {
        "id": "asarnil-the-dragonlord",
        "name": "Asarnil The Dragonlord",
        "kind": "character",
        "type": "hero",
        "attacks": "+4",
        "hits": null,
        "armour": null,
        "command": 8,
        "unitSize": "1",
        "points": 190,
        "min": null,
        "max": 1,
        "rules": [
          "dragons"
        ],
        "alliedWith": [
          "araby",
          "dogs-of-war",
          "empire",
          "high-elves",
          "wood-elves"
        ],
        "incompatibleWith": [
          "gotrek-and-felix",
          "long-drongs-slayer-pirates",
          "mengils-manflyers"
        ],
        "incompatibleArmyUnits": [
          {
            "army": "dogs-of-war",
            "unit": "dwarfs"
          }
        ],
        "countsAs": "Counts as one Hero of any type and as one limited Monstrous Mount (the highest-point-value one) that causes terror."
      },
      {
        "id": "gotrek-and-felix",
        "name": "Gotrek and Felix",
        "kind": "character",
        "type": "hero",
        "attacks": "+2",
        "hits": null,
        "armour": null,
        "command": 8,
        "unitSize": "1",
        "points": 100,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "bretonnia",
          "cathay",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "kislev",
          "witch-hunters"
        ],
        "incompatibleWith": [
          "asarnil-the-dragonlord",
          "mengils-manflyers",
          "oglah-khans-wolfboyz",
          "rugluds-armoured-orcs"
        ],
        "countsAs": "Counts as one Hero of any type."
      },
      {
        "id": "the-witch-hunters",
        "name": "The Witch Hunters",
        "kind": "character",
        "type": "hero",
        "attacks": "+1",
        "hits": null,
        "armour": null,
        "command": 8,
        "unitSize": "1",
        "points": 90,
        "min": null,
        "max": 1,
        "alliedWith": [
          "albion",
          "araby",
          "bretonnia",
          "dogs-of-war",
          "dwarfs",
          "empire",
          "high-elves",
          "kislev",
          "lizardmen",
          "witch-hunters",
          "wood-elves"
        ],
        "incompatibleWith": [
          "the-cursed-company"
        ],
        "countsAs": "Counts as one Hero of any type."
      }
    ],
    "rules": [
      {
        "id": "for-hire",
        "title": "For hire",
        "summary": "An army may hire at most one Regiment of Renown per full 1000 points, only those allowed by the Allies Table. A hired unit counts toward the per-1000 limit of the unit type given in its hiring entry."
      },
      {
        "id": "led-by-the-hero",
        "title": "Led by the Hero",
        "summary": "Regiments cost 10 points more than the equivalent standard unit (already included in the listed cost) and one stand gets +1 Attack in total. Regiments and their heroes cannot carry magic items."
      },
      {
        "id": "independent-and-exclusive",
        "title": "Independent and Exclusive",
        "summary": "Hired units ignore the army's racial rules, good and bad, and cannot be targeted or helped by friendly spells. They order and brigade normally but roll Blunders separately from the rest of the army. Each regiment can be hired once per army; if both players hire the same one, a die roll for fun decides who has the 'authentic' unit."
      },
      {
        "id": "pikemen",
        "title": "Pikemen",
        "summary": "Based facing the short edge like cavalry, cannot enter dense terrain, get no charge bonus and give none to enemies charging their front, and can only be supported by other Pikemen."
      },
      {
        "id": "dense-terrain",
        "title": "Dense Terrain",
        "summary": "The unit suffers no Command penalty for dense terrain."
      },
      {
        "id": "throwing-weapons",
        "title": "Throwing weapons",
        "summary": "Short-range shooting (15 cm) with 360 degree vision for evading and shooting; the unit still needs line of sight from its front edge to charge."
      },
      {
        "id": "undead",
        "title": "Undead",
        "summary": "Never acts on initiative, ignores the -1 Command penalty for nearby enemies and the combat penalty for fighting terrifying troops, and cannot be confused."
      },
      {
        "id": "repeating-crossbows",
        "title": "Repeating crossbows",
        "summary": "Shoots twice at up to 15 cm and once up to 30 cm; against chargers each stand shoots once regardless of range."
      },
      {
        "id": "pistols",
        "title": "Pistols",
        "summary": "Short-range shooting (15 cm) with 360 degree vision; still needs line of sight from its front edge to charge."
      },
      {
        "id": "ogres",
        "title": "Ogres",
        "summary": "If an Ogre unit could charge an enemy human unit on initiative at the start of the Command phase, it must do so (not against Dwarfs, Elves and the like)."
      },
      {
        "id": "light-cavalry",
        "title": "Light Cavalry",
        "summary": "Short-range shooting (15 cm) with 360 degree vision; still needs line of sight from its front edge to charge."
      },
      {
        "id": "birdmen",
        "title": "Birdmen",
        "summary": "Fly and still shoot with crossbows, but can be pursued by any enemy type; based facing the long edge like infantry."
      },
      {
        "id": "galloper-guns",
        "title": "Galloper Guns",
        "summary": "Light artillery with cannon rules: move 20 cm, range 40 cm, and shooting at chargers with grapeshot as normal."
      },
      {
        "id": "dragons",
        "title": "Dragons",
        "summary": "Asarnil's dragon flies (move 100 cm), adds +3 Attacks (already in his profile), breathes fire when attached to a unit not in combat, and causes terror."
      }
    ]
  }
};
