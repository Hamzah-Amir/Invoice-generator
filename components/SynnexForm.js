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

    const inputClass = 'w-full px-5 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white hover:border-gray-400'
    const labelClass = 'block text-sm font-bold text-gray-800 mb-3 uppercase tracking-wide'
    const errorClass = 'text-red-600 text-xs mt-2 block font-medium'
    const sectionClass = 'mb-10 p-6 bg-gradient-to-r from-gray-50 to-white rounded-xl border border-gray-100'
    const sectionTitleClass = 'text-xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-blue-500 flex items-center gap-2'

    return (
        <main className='min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50 py-12 px-4 sm:px-6 lg:px-8'>
            <div className='max-w-5xl mx-auto'>
                {/* Header with Template Badge */}
                <div className='text-center mb-12'>
                    <div className='inline-block mb-4'>
                        <span className='px-6 py-2 bg-blue-600 text-white font-bold rounded-full text-sm uppercase tracking-wide shadow-lg'>
                            Synnex
                        </span>
                    </div>
                    <h1 className='text-5xl font-extrabold text-gray-900 mb-3 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent'>
                        Invoice Generator
                    </h1>
                    <p className='text-gray-600 text-lg'>Fill in the details below to generate your invoice</p>
                </div>

                <form 
                    onSubmit={handleSubmit(onSubmit)} 
                    className='bg-white border-2 border-gray-200 rounded-2xl shadow-xl p-10 space-y-10 hover:shadow-2xl transition-shadow'
                >
                    {/* Invoice Details Section */}
                    <div className={sectionClass}>
                        <h2 className={sectionTitleClass}>
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            Invoice Details
                        </h2>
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
                        <h2 className={sectionTitleClass}>
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            Order Details
                        </h2>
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
                        <h2 className={sectionTitleClass}>
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            Bill To
                        </h2>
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
                        <h2 className={sectionTitleClass}>
                            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                            Ship To
                        </h2>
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
                    <div className='flex justify-center pt-8'>
                        <button 
                            type="submit" 
                            className='px-12 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold rounded-full hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 text-lg uppercase tracking-wide'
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