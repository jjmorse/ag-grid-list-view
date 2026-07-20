export interface Game {
  name: string;
  console: string;
  year: number;
  genre: string;
  publisher: string;
  /** Copies sold, in millions. */
  unitsSoldM: number;
  /** Critic/user rating, 0-100. */
  rating: number;
}

export const games: Game[] = [
  { name: 'Super Mario Bros.', console: 'NES', year: 1985, genre: 'Platformer', publisher: 'Nintendo', unitsSoldM: 40.24, rating: 92 },
  { name: 'Tetris', console: 'Game Boy', year: 1989, genre: 'Puzzle', publisher: 'Nintendo', unitsSoldM: 35, rating: 94 },
  { name: 'Super Mario Land', console: 'Game Boy', year: 1989, genre: 'Platformer', publisher: 'Nintendo', unitsSoldM: 18.14, rating: 78 },
  { name: 'Sonic the Hedgehog', console: 'Sega Genesis', year: 1991, genre: 'Platformer', publisher: 'Sega', unitsSoldM: 15, rating: 86 },
  { name: 'Street Fighter II', console: 'SNES', year: 1992, genre: 'Fighting', publisher: 'Capcom', unitsSoldM: 6.3, rating: 91 },
  { name: 'Super Mario Kart', console: 'SNES', year: 1992, genre: 'Racing', publisher: 'Nintendo', unitsSoldM: 8.76, rating: 88 },
  { name: 'Donkey Kong Country', console: 'SNES', year: 1994, genre: 'Platformer', publisher: 'Nintendo', unitsSoldM: 9.3, rating: 90 },
  { name: 'Super Mario 64', console: 'Nintendo 64', year: 1996, genre: 'Platformer', publisher: 'Nintendo', unitsSoldM: 11.91, rating: 94 },
  { name: 'GoldenEye 007', console: 'Nintendo 64', year: 1997, genre: 'Shooter', publisher: 'Rare', unitsSoldM: 8.09, rating: 96 },
  { name: 'Final Fantasy VII', console: 'PlayStation', year: 1997, genre: 'RPG', publisher: 'Square', unitsSoldM: 13.71, rating: 92 },
  { name: 'Gran Turismo', console: 'PlayStation', year: 1997, genre: 'Racing', publisher: 'Sony', unitsSoldM: 10.85, rating: 95 },
  { name: 'Pokémon Red/Blue', console: 'Game Boy', year: 1998, genre: 'RPG', publisher: 'Nintendo', unitsSoldM: 31.38, rating: 89 },
  { name: 'The Legend of Zelda: Ocarina of Time', console: 'Nintendo 64', year: 1998, genre: 'Action-Adventure', publisher: 'Nintendo', unitsSoldM: 7.6, rating: 99 },
  { name: 'Super Smash Bros.', console: 'Nintendo 64', year: 1999, genre: 'Fighting', publisher: 'Nintendo', unitsSoldM: 5.55, rating: 87 },
  { name: 'Grand Theft Auto III', console: 'PlayStation 2', year: 2001, genre: 'Action-Adventure', publisher: 'Rockstar Games', unitsSoldM: 14.5, rating: 97 },
  { name: 'Halo: Combat Evolved', console: 'Xbox', year: 2001, genre: 'Shooter', publisher: 'Microsoft', unitsSoldM: 6.43, rating: 97 },
  { name: 'Super Mario Sunshine', console: 'GameCube', year: 2002, genre: 'Platformer', publisher: 'Nintendo', unitsSoldM: 6.35, rating: 92 },
  { name: 'Grand Theft Auto: San Andreas', console: 'PlayStation 2', year: 2004, genre: 'Action-Adventure', publisher: 'Rockstar Games', unitsSoldM: 27.5, rating: 95 },
  { name: 'World of Warcraft', console: 'PC', year: 2004, genre: 'MMORPG', publisher: 'Blizzard', unitsSoldM: 14, rating: 93 },
  { name: 'Wii Sports', console: 'Wii', year: 2006, genre: 'Sports', publisher: 'Nintendo', unitsSoldM: 82.9, rating: 76 },
  { name: 'The Legend of Zelda: Twilight Princess', console: 'Wii', year: 2006, genre: 'Action-Adventure', publisher: 'Nintendo', unitsSoldM: 8.85, rating: 95 },
  { name: 'Call of Duty 4: Modern Warfare', console: 'Xbox 360', year: 2007, genre: 'Shooter', publisher: 'Activision', unitsSoldM: 15, rating: 92 },
  { name: 'Mario Kart Wii', console: 'Wii', year: 2008, genre: 'Racing', publisher: 'Nintendo', unitsSoldM: 37.38, rating: 82 },
  { name: 'Minecraft', console: 'PC', year: 2011, genre: 'Sandbox', publisher: 'Mojang', unitsSoldM: 300, rating: 93 },
  { name: 'The Elder Scrolls V: Skyrim', console: 'PlayStation 3', year: 2011, genre: 'RPG', publisher: 'Bethesda', unitsSoldM: 30, rating: 96 },
  { name: 'Grand Theft Auto V', console: 'PlayStation 3', year: 2013, genre: 'Action-Adventure', publisher: 'Rockstar Games', unitsSoldM: 190, rating: 97 },
  { name: 'The Legend of Zelda: Breath of the Wild', console: 'Nintendo Switch', year: 2017, genre: 'Action-Adventure', publisher: 'Nintendo', unitsSoldM: 31.15, rating: 97 },
  { name: 'Fortnite', console: 'PlayStation 4', year: 2017, genre: 'Battle Royale', publisher: 'Epic Games', unitsSoldM: 0, rating: 84 },
  { name: 'Animal Crossing: New Horizons', console: 'Nintendo Switch', year: 2020, genre: 'Simulation', publisher: 'Nintendo', unitsSoldM: 45.36, rating: 90 },
  { name: 'Elden Ring', console: 'PlayStation 5', year: 2022, genre: 'Action RPG', publisher: 'Bandai Namco', unitsSoldM: 25, rating: 96 },
];
