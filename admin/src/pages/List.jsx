import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { backendUrl } from '../App'
import { toast } from 'react-toastify'
import { currency } from '../App'

const List = () => {
	const [list, setList] = useState([])

	const fetchList = async () => {
		try {
			const response = await axios.get(backendUrl + '/api/product/list')
			if (response.data.success) {
				setList(response.data.products)
			} else {
				toast.error(response.data.message)
			}
		} catch (error) {
			console.log(error)
			toast.error('Failed to fetch list')
		}
	}

	const removeProduct = async (productId) => {
		const token = localStorage.getItem('token') || ''
		try {
			const response = await axios.post(
				backendUrl + '/api/product/remove',
				{ productId },
				{ headers: { token } }
			)
			if (response.data.success) {
				toast.success('Product removed successfully')
				await fetchList()
			} else {
				toast.error(response.data.message)
			}
		} catch (error) {
			console.log(error)
			toast.error('Failed to remove product')
		}
	}

	useEffect(() => {
		fetchList()
	}, [])

	return (
		<>
			<p className='mb-2'>All products List</p>
			<div className='flex flex-col gap-2'>
				{/* list table title */}
				<div className='hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm'>
					<b>Image</b>
					<b>Name</b>
					<b>Category</b>
					<b>Price</b>
					<b className='text-center'>Actions</b>
				</div>

				{/* products list */}
				{
					list.map((item) => (
						<div key={item._id} className='grid grid-cols-[1fr_3fr_1fr] md:grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center border py-1 px-2 bg-white text-sm'>
							{
								item.image?.[0]?.url ? (
									<img className='w-12' src={item.image[0].url} alt={item.name} />
								) : (
									<div className='w-12 h-12 bg-gray-200 flex items-center justify-center text-xs text-gray-500'>No Image</div>
								)
							}
							<p>{item.name}</p>
							<p>{item.category}</p>
							<p>{currency} {item.price}</p>
							<p onClick={() => removeProduct(item._id)} className='text-right md:text-center cursor-pointer text-lg'>X</p>
						</div>
					))
				}
			</div>
		</>
	)
}

export default List
