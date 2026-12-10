// Author: Derek Nelson
const gameButtons = document.querySelectorAll(".left-box ul li button");
const game_image = document.getElementById("game-image");
const game_paragraph = document.getElementById("game-paragraph");
const search_box = document.getElementById("game-search");

const games = {
  // Page 1
  "SkywardSword": {
    text: "Released for the Nintendo Wii in 2011, Skyward Sword is the chronological origin of the series. Living on the floating island of Skyloft, a young knight named Link travels to the surface below to rescue his childhood friend Zelda, forging the Master Sword and beginning the eternal cycle of the Triforce.",
    image: "Assets/Skyward Sword.png"
  },
  "TheMinishCap": {
    text: "Released for the Game Boy Advance in 2004, The Minish Cap follows Link as he partners with a talking cap named Ezlo to shrink down to the size of the tiny Picori people. Together, they journey across Hyrule to mend the broken Picori Blade and stop the sorcerer Vaati from petrifying Princess Zelda.",
    image: "Assets/The Minish Cap.png"
  },
  "FourSwords": {
    text: "Originally bundled with A Link to the Past on the Game Boy Advance in 2002, Four Swords is a multiplayer adventure where Link pulls the mystical Four Sword from its pedestal. Doing so splits him into four copies who must work together to rescue Princess Zelda from the wind mage Vaati.",
    image: "Assets/Four Swords.png"
  },
  "OcarinaofTime": {
    text: "Released for the Nintendo 64 in 1998, Ocarina of Time follows Link as he travels seven years through time to stop Ganondorf from claiming the Triforce. Its climactic final battle serves as the pivotal turning point that splits the Zelda timeline into three distinct branches.",
    image: "Assets/Ocarina Of Time.png"
  },

  // Page 2
  "Majora'sMask": {
    text: "Released for the Nintendo 64 in 2000, Majora's Mask picks up shortly after Ocarina of Time as a young Link wanders into the parallel world of Termina. Armed with magical transformation masks, he must repeatedly relive a three-day cycle to stop the Skull Kid from crashing the moon into the land.",
    image: "Assets/Majoras Mask.png"
  },
  "TwilightPrincess": {
    text: "Released for the Nintendo GameCube and Wii in 2006, Twilight Princess takes place centuries after Majora's Mask when Hyrule is engulfed by a shadowy Twilight Realm. Transformed into a wolf upon entering the shadows, Link teams up with a mischievous imp named Midna to save both Hyrule and the Twilight Realm.",
    image: "Assets/Twilight Princess.png"
  },
  "FourSwordsAdventures": {
    text: "Released for the Nintendo GameCube in 2004, Four Swords Adventures sees Link once again split into four heroes using the Four Sword after Shadow Link kidnaps Princess Zelda and the shrine maidens. The four Links must battle across Hyrule to defeat Vaati and a newly reincarnated Ganon.",
    image: "Assets/Four Swords Adventures.png"
  },

  // Page 3
  "ALinktothePast": {
    text: "Released for the Super Nintendo Entertainment System (SNES) in 1991, A Link to the Past tasks Link with rescuing the descendants of the Seven Sages to stop the wizard Agahnim from breaking Ganon's seal. Link travels between the Light World and the corrupted Dark World to restore peace to Hyrule.",
    image: "Assets/A Link to the Past.png"
  },
  "Link'sAwakening": {
    text: "Released for the Game Boy in 1993, Link's Awakening follows the hero from A Link to the Past after a storm shipwrecks him on the mysterious Koholint Island. To escape and return home, Link must collect eight musical instruments to wake the Wind Fish.",
    image: "Assets/Links Awakening.png"
  },
  "OracleofAges": {
    text: "Released for the Game Boy Color in 2001 alongside Oracle of Seasons, Oracle of Ages sends Link to the land of Labrynna. Using the Harp of Ages to travel between the past and present, Link must rescue Nayru, the Oracle of Ages, from the sorceress Veran.",
    image: "Assets/Oracle of Ages.png"
  },
  "OracleofSeasons": {
    text: "Released for the Game Boy Color in 2001 alongside Oracle of Ages, Oracle of Seasons transports Link to the land of Holodrum. Wielding the Rod of Seasons to change the climate at will, Link sets out to rescue Din, the Oracle of Seasons, from General Onox.",
    image: "Assets/Oracle of Seasons.png"
  },
  "ALinkBetweenWorlds": {
    text: "Released for the Nintendo 3DS in 2013, A Link Between Worlds returns to the Hyrule of A Link to the Past generations later. Using a magical bracelet that lets him merge into walls as a living painting, Link travels to the crumbling parallel kingdom of Lorule to stop the sorcerer Yuga.",
    image: "Assets/A Link Between Worlds.png"
  },
  "TriforceHeros": {
    text: "Released for the Nintendo 3DS in 2015, Tri Force Heroes follows three Links who team up in the fashion-obsessed kingdom of Hytopia. Wearing special outfits that grant unique abilities, the trio stacks on top of one another to solve puzzles and lift a witch's curse placed on Princess Styla.",
    image: "Assets/Triforce Heros.png"
  },
  "EchosofWisdom": {
    text: "Released for the Nintendo Switch in 2024, Echoes of Wisdom puts Princess Zelda in the starring role after mysterious rifts swallow up Hyrule and capture Link. Teaming up with a fairy named Tri, Zelda uses the Tri Rod to create 'echoes'—magical copies of objects and monsters—to save the kingdom.",
    image: "Assets/Echos of Wisdom.png"
  },
  "TheLegendofZelda": {
    text: "Released for the Nintendo Entertainment System (NES) in 1986, the original Legend of Zelda begins the series in a ruined Hyrule overrun by Ganon's army. Link explores a vast overworld and eight dangerous dungeons to reassemble the shattered Triforce of Wisdom and rescue Princess Zelda.",
    image: "Assets/The Legend of Zelda.png"
  },
  "TheLegendofZeldaII": {
    text: "Released for the Nintendo Entertainment System (NES) in 1987, Zelda II: The Adventure of Link shifts to side-scrolling action and RPG-style leveling. A sixteen-year-old Link must place six crystals in palaces across Hyrule to unlock the Great Palace and awaken a sleeping Princess Zelda from an ancient spell.",
    image: "Assets/The Legend of Zelda II.png"
  },

  // Page 4
  "TheWindWaker": {
    text: "Released for the Nintendo GameCube in 2002, The Wind Waker takes place on the Great Sea, a vast ocean dotted with islands that are the mountaintops of ancient, flooded Hyrule. Sailing aboard a talking boat named the King of Red Lions, Link sets out to rescue his kidnapped sister and stop Ganondorf's return.",
    image: "Assets/The Wind Waker.png"
  },
  "PhantomHourglass": {
    text: "Released for the Nintendo DS in 2007, Phantom Hourglass is a direct sequel to The Wind Waker utilizing touch-screen controls. After Tetra is kidnapped by a mysterious Ghost Ship, Link teams up with Captain Linebeck to chart uncharted waters and defeat the life-draining monster Bellum.",
    image: "Assets/Phantom Hourglass.png"
  },
  "SpiritTracks": {
    text: "Released for the Nintendo DS in 2009, Spirit Tracks is set a century after Phantom Hourglass in the newly founded kingdom of New Hyrule. Working alongside Princess Zelda's spirit, Link drives a steam locomotive across vanishing rail tracks to restore the Tower of Spirits and prevent the Demon King Malladus from returning.",
    image: "Assets/Spirit Tracks.png"
  }
};


function selectButton(clickedButton) {
  gameButtons.forEach(function (btn) {
    btn.classList.remove("selected");
  });
  clickedButton.classList.add("selected");
}

// only buttons that exist on each page are loaded
function getSelectedButton() {
  gameButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const game = games[btn.id];
      selectButton(btn);
      game_paragraph.textContent = game.text;
      game_image.style.backgroundImage = `url('${game.image}')`;
    });
  });
}



if (search_box) {
  search_box.addEventListener("input", (event) => {
    const query = event.target.value.trim().toLowerCase();
    let firstMatch = null;
    gameButtons.forEach((btn) => {
      const name = btn.textContent.toLowerCase().replace(/'/g, "");
      if (name.includes(query)) {
        btn.parentElement.style.display = '';
        if (firstMatch === null) {
          firstMatch = btn;
        }
      } else {
        btn.parentElement.style.display = 'none';
      }
    });
    if (firstMatch !== null) {
      firstMatch.click();
    } else {
      game_image.style.backgroundImage = 'none';
      game_paragraph.textContent = "No games found matching your search.";
    }
  });
}

getSelectedButton();

// select whichever button is first on this page
if (gameButtons.length > 0) {
  gameButtons[0].click();
}