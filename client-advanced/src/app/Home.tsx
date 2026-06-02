'use client'

import { PUBLIC_PAGES } from '@/config/pages/public.config'
import authService from '@/services/auth.service'
import { useMutation } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { CardItem } from './CardItem'
import { useProfile } from './hooks/useProfile'
import { MOVIES } from './movies.data'

import paymentService from '@/services/payment.service'
import cn from 'clsx'
import Link from 'next/link'

export function Home() {
	const { push } = useRouter()

	const { user } = useProfile()

	const { mutate: mutateLogout, isPending: isLogoutPending } = useMutation({
		mutationKey: ['logout'],
		mutationFn: () => authService.logout(),
		onSuccess() {
			push(PUBLIC_PAGES.LOGIN)
		},
	})

	const {
		mutate: makePayment,
		isPending,
		data,
	} = useMutation({
		mutationKey: ['makePayment'],
		mutationFn: () => paymentService.makePayment(1),
		onSuccess(data) {
			const token = data?.data.confirmationToken

			if (token) {
				push(`/payment/${token}`)
			}
		},
	})

	return (
		<main className='min-h-screen p-6'>
			{user.isLoggedIn ? (
				<>
					<div className='mb-10'>
						<h2 className='text-2xl font-bold'>Привет, {user.name}</h2>
						<p className='text-lg'>Ваш email: {user.email}</p>

						<button onClick={() => mutateLogout()} disabled={isLogoutPending}>
							Logout
						</button>
					</div>
					<div className='relative'>
						{!user.subscriptionEndDate && (
							<div
								className={cn(
									'bg-white/10 absolute h-full w-full inset-0 backdrop-blur-lg rounded-lg shadow-2xl overflow-hidden flex items-center justify-center'
								)}
							>
								<button onClick={() => makePayment()} disabled={isPending}>
									{isPending ? 'Loading...' : 'Pay subscription'}
								</button>
							</div>
						)}
						<div className={cn('grid grid-cols-3 gap-6 ')}>
							{MOVIES.map(movie => (
								<CardItem key={movie.name} movie={movie} />
							))}
						</div>
					</div>
				</>
			) : (
				<p>
					Plz <Link href='/login'>login</Link>
				</p>
			)}
		</main>
	)
}
