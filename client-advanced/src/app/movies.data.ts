export interface IMovie {
	name: string
	poster: string
	year: string
}

export const MOVIES: IMovie[] = [
	{
		name: 'The Shawshank',
		poster:
			'https://upload.wikimedia.org/wikipedia/en/8/81/ShawshankRedemptionMoviePoster.jpg',
		year: '1994',
	},
	{
		name: 'The Godfather',
		poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
		year: '1972',
	},
	{
		name: 'The Godfather II',
		poster:
			'https://upload.wikimedia.org/wikipedia/en/0/03/Godfather_part_ii.jpg',
		year: '1974',
	},
	{
		name: "Schindler's List",
		poster:
			'https://upload.wikimedia.org/wikipedia/en/3/38/Schindler%27s_List_movie.jpg',
		year: '1993',
	},
	{
		name: 'Inception',
		poster:
			'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
		year: '2010',
	},
	{
		name: 'Fight Club',
		poster:
			'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
		year: '1999',
	},
]
