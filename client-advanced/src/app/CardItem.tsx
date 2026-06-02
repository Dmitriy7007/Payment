import Image from 'next/image'
import { IMovie } from './movies.data'

export function CardItem({ movie }: { movie: IMovie }) {
	return (
		<div className='text-center'>
			<Image
				src={movie.poster}
				alt={movie.name}
				width={200}
				height={300}
				className='rounded-lg shadow-2xl overflow-hidden'
			/>
			<h2 className={`my-1.5 text-base font-semibold h-12`}>{movie.name}</h2>
			<p className='mb-3 text-sm text-gray-500'>{movie.year}</p>
			<button>Watch</button>
		</div>
	)
}
