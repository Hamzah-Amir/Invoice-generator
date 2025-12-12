'use client'
import React from 'react'
import { useForm } from 'react-hook-form'

export const SynnexForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = async (data) => {
        console.log(data);
        const res = await fetch('/api/generate/synnexPdf', {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        }
        )
    };

    const inputClass = 'w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-transparent transition duration-200'
    const labelClass = 'block text-sm font-semibold text-gray-700 mb-2'
    const errorClass = 'text-red-500 text-xs mt-1 block'
    const sectionClass = 'mb-8'
    const sectionTitleClass = 'text-lg font-bold text-gray-800 mb-4 pb-2 border-b-2 border-gray-300'

    return (
        <main className='min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-4xl mx-auto'>
                <div className='text-center mb-12'>
                    <h1 className='text-4xl font-bold text-gray-900 mb-2'>Synnex Invoice Generator</h1>
                    <p className='text-gray-600'>Fill in the details below to generate your invoice</p>
                </div>

                <form 
                    onSubmit={handleSubmit(onSubmit)} 
                    className='bg-white border border-gray-200 rounded-xl shadow-md p-8 space-y-8'
                >
                    {/* Invoice Details Section */}
                    <div className={sectionClass}>
                        <h2 className={sectionTitleClass}>Invoice Details</h2>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                            <div>
                                <label htmlFor="invoiceNumber" className={labelClass}>Invoice Number *</label>
                                <input
                                    id="invoiceNumber"
                                    className={inputClass}
                                    {...register('invoiceNumber', { required: true })}
                                />
                                {errors.invoiceNumber && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='purchaseNo' className={labelClass}>Purchase Number *</label>
                                <input
                                    id="purchaseNo"
                                    type='text'
                                    className={inputClass}
                                    {...register('purchaseNo', { required: true })}
                                />
                                {errors.purchaseNo && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='approval' className={labelClass}>Approval No *</label>
                                <input
                                    id="approval"
                                    type='text'
                                    className={inputClass}
                                    {...register('approval', { required: true })}
                                />
                                {errors.approval && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='Customer' className={labelClass}>Customer No *</label>
                                <input
                                    id="Customer"
                                    type='text'
                                    className={inputClass}
                                    {...register('Customer', { required: true })}
                                />
                                {errors.Customer && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='date' className={labelClass}>Date</label>
                                <input
                                    id="date"
                                    type="date"
                                    className={inputClass}
                                    {...register('date', { required: false })}
                                />
                                {errors.date && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='weight' className={labelClass}>Weight</label>
                                <input
                                    id="weight"
                                    type='text'
                                    className={inputClass}
                                    {...register('weight', { required: false })}
                                />
                                {errors.weight && <span className={errorClass}>This field is required</span>}
                            </div>
                        </div>
                    </div>

                    {/* Amount & Quantity Section */}
                    <div className={sectionClass}>
                        <h2 className={sectionTitleClass}>Order Details</h2>
                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                            <div>
                                <label htmlFor="amount" className={labelClass}>Amount *</label>
                                <input
                                    id="amount"
                                    type="text"
                                    className={inputClass}
                                    {...register('amount', { required: true })}
                                />
                                {errors.amount && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='quantity' className={labelClass}>Quantity *</label>
                                <input
                                    id="quantity"
                                    type='number'
                                    className={inputClass}
                                    {...register("quantity", { required: true })}
                                />
                                {errors.quantity && <span className={errorClass}>This field is required</span>}
                            </div>
                        </div>
                    </div>

                    {/* Bill To Section */}
                    <div className={sectionClass}>
                        <h2 className={sectionTitleClass}>Bill To</h2>
                        <div className='space-y-4'>
                            <div>
                                <label htmlFor='name' className={labelClass}>Company Name *</label>
                                <input
                                    id="name"
                                    type='text'
                                    className={inputClass}
                                    {...register("name", { required: true })}
                                />
                                {errors.name && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='address1' className={labelClass}>Address Line 1 *</label>
                                <input
                                    id="address1"
                                    type='text'
                                    className={inputClass}
                                    {...register("address1", { required: true })}
                                />
                                {errors.address1 && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='address2' className={labelClass}>Address Line 2 (Optional)</label>
                                <input
                                    id="address2"
                                    type='text'
                                    className={inputClass}
                                    {...register("address2", { required: false })}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Ship To Section */}
                    <div className={sectionClass}>
                        <h2 className={sectionTitleClass}>Ship To</h2>
                        <div className='space-y-4'>
                            <div>
                                <label htmlFor='companyName' className={labelClass}>Company Name *</label>
                                <input
                                    id="companyName"
                                    type='text'
                                    className={inputClass}
                                    {...register("companyName", { required: true })}
                                />
                                {errors.companyName && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div>
                                <label htmlFor='companyName2' className={labelClass}>Company Name 2 (Optional)</label>
                                <input
                                    id="companyName2"
                                    type='text'
                                    className={inputClass}
                                    {...register("companyName2", { required: false })}
                                />
                            </div>
                            <div>
                                <label htmlFor='shipAddressLine1' className={labelClass}>Shipping Address Line 1 *</label>
                                <input
                                    id="shipAddressLine1"
                                    type='text'
                                    className={inputClass}
                                    {...register("shipAddressLine1", { required: true })}
                                />
                                {errors.shipAddressLine1 && <span className={errorClass}>This field is required</span>}
                            </div>
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-6'>
                                <div>
                                    <label htmlFor='shipCity' className={labelClass}>Shipping City *</label>
                                    <input
                                        id="shipCity"
                                        type='text'
                                        className={inputClass}
                                        {...register("shipCity", { required: true })}
                                    />
                                    {errors.shipCity && <span className={errorClass}>This field is required</span>}
                                </div>
                                <div>
                                    <label htmlFor='postalCode' className={labelClass}>Postal Code *</label>
                                    <input
                                        id="postalCode"
                                        type='text'
                                        className={inputClass}
                                        {...register("postalCode", { required: true })}
                                    />
                                    {errors.postalCode && <span className={errorClass}>This field is required</span>}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className='flex justify-center pt-6'>
                        <button 
                            type="submit" 
                            className='px-8 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition duration-200 shadow-md'
                        >
                            Generate Invoice
                        </button>
                    </div>
                </form>
            </div>
        </main>
    )
}

export default SynnexForm