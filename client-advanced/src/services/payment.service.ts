import { instance } from '@/api/axios'

class PaymentService {
	async makePayment(months: number) {
		const response = await instance.post<{ confirmationToken: string }>(
			`/transaction/make-payment`,
			{ months }
		)

		return response
	}
}

export default new PaymentService()
