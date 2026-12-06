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
    }
  ]
};
