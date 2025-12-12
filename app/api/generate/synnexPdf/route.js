import { NextResponse } from 'next/server';
import { PDFDocument, StandardFonts, rgb, degrees } from 'pdf-lib'
import fs from "fs/promises"
import path from 'path'

export async function POST(req) {
    const body = await req.json()
    const date = body.date
    const unitPrice = body.amount;
    const invoiceNo = body.invoiceNumber
    const extNetPrice = Number(unitPrice).toFixed(2)
    const qty = body.quantity;
    const totalPrice = unitPrice * qty;
    const merchandiseTotal = Number(unitPrice * qty).toFixed(2);
    const invoiceTotal = Number(unitPrice * qty).toFixed(2);
    const invoiceTotalHead = unitPrice * qty;
    const purchaseNo = body.purchaseNo
    const approval = body.approval
    const customer = body.Customer
    const weight = body.weight
    const companyName = body.name
    const addressLine1 = body.address1
    const addressLine2 = body.address2 || ""
    const shipCompanyName1 = body.companyName 
    const shipCompanyName2 = body.companyName2 
    const shipAddressLine1 = body.shipAddressLine1
    const city = body.shipCity
    const postCode = body.postalCode

    const filePath = "C:/Users/Hamza/project/invoice_generator/public/templates/synnex.pdf"
    const template = await fs.readFile(filePath)
    const pdfDoc = await PDFDocument.load(template)
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.Helvetica)
    const pages = pdfDoc.getPages()
    const firstPage = pages[0]
    firstPage.setFont(helveticaFont)
    // Draawing Rectangles

    // Rectangle on merchandise total
    firstPage.drawRectangle({
        x: 500, // X-coordinate of the bottom-left corner
        y: 372, // Y-coordinate of the bottom-left corner
        width: 50, // Width of the rectangle
        height: 15, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });
    // Draw Rectangle for invoice Total
    firstPage.drawRectangle({
        x: 500, // X-coordinate of the bottom-left corner
        y: 330, // Y-coordinate of the bottom-left corner
        width: 50, // Width of the rectangle
        height: 15, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for Unit Price
    firstPage.drawRectangle({
        x: 451, // X-coordinate of the bottom-left corner
        y: 424, // Y-coordinate of the bottom-left corner
        width: 200, // Width of the rectangle
        height: 16, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for invoice total head
    firstPage.drawRectangle({
        x: 327, // X-coordinate of the bottom-left corner
        y: 682, // Y-coordinate of the bottom-left corner
        width: 30, // Width of the rectangle
        height: 10, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for purchase No
    firstPage.drawRectangle({
        x: 23, // X-coordinate of the bottom-left corner
        y: 708, // Y-coordinate of the bottom-left corner
        width: 50, // Width of the rectangle
        height: 10, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for approval No
    firstPage.drawRectangle({
        x: 23, // X-coordinate of the bottom-left corner
        y: 657, // Y-coordinate of the bottom-left corner
        width: 50, // Width of the rectangle
        height: 10, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for Customer No
    firstPage.drawRectangle({
        x: 146, // X-coordinate of the bottom-left corner
        y: 708, // Y-coordinate of the bottom-left corner
        width: 50, // Width of the rectangle
        height: 10, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for Weight
    firstPage.drawRectangle({
        x: 232, // X-coordinate of the bottom-left corner
        y: 657, // Y-coordinate of the bottom-left corner
        width: 50, // Width of the rectangle
        height: 10, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for Invoice No
    firstPage.drawRectangle({
        x: 326, // X-coordinate of the bottom-left corner
        y: 708, // Y-coordinate of the bottom-left corner
        width: 50, // Width of the rectangle
        height: 10, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for Date
    // firstPage.drawRectangle({
    //     x: 406, // X-coordinate of the bottom-left corner
    //     y: 708, // Y-coordinate of the bottom-left corner
    //     width: 50, // Width of the rectangle
    //     height: 10, // Height of the rectangle
    //     color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
    //     borderColor: rgb(1, 1, 1), // Border color
    //     borderWidth: 1, // Border width
    //     opacity: 1, // Opacity of the fill
    //     borderOpacity: 1, // Opacity of the border
    // });

    // Draw Rectangle for Address Block
    firstPage.drawRectangle({
        x: 31, // X-coordinate of the bottom-left corner
        y: 590, // Y-coordinate of the bottom-left corner
        width: 150, // Width of the rectangle
        height: 45, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });
    
    // Draw Rectangle for Ship Block
    firstPage.drawRectangle({
        x: 298, // X-coordinate of the bottom-left corner
        y: 581, // Y-coordinate of the bottom-left corner
        width: 150, // Width of the rectangle
        height: 53, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });

    // Draw Rectangle for Sold to Block
    firstPage.drawRectangle({
        x: 298, // X-coordinate of the bottom-left corner
        y: 504, // Y-coordinate of the bottom-left corner
        width: 150, // Width of the rectangle
        height: 31, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });
    
    // Draw Rectangle for Quantity
    firstPage.drawRectangle({
        x: 52, // X-coordinate of the bottom-left corner
        y: 424, // Y-coordinate of the bottom-left corner
        width: 35, // Width of the rectangle
        height: 10, // Height of the rectangle
        color: rgb(1, 1, 1), // Fill color (RGB values from 0 to 1)
        borderColor: rgb(1, 1, 1), // Border color
        borderWidth: 1, // Border width
        opacity: 1, // Opacity of the fill
        borderOpacity: 1, // Opacity of the border
    });
    

    // Writing on PDF

    // Writing date
    firstPage.drawText(date, {
        x: 406,
        y: 708,
        size: 7.5
    })

    // Writing Invoice No
    firstPage.drawText(invoiceNo, {
        x: 326,
        y: 708,
        size: 7.5
    })

    // Writing Purchase No
    firstPage.drawText(purchaseNo, {
        x: 23,
        y: 708,
        size: 7.5
    })

    // Writing approval No
    firstPage.drawText(approval, {
        x: 23,
        y: 657,
        size: 7.5
    })

      // Writing Customer No
    firstPage.drawText(customer, {
        x: 146,
        y: 708,
        size: 7.5
    })

      // Writing Weight
    firstPage.drawText(weight, {
        x: 232,
        y: 657,
        size: 7.5
    })

    // Writing Dollar Sign
    firstPage.drawText("$", {
        x: 510,
        y: 372,
        size: 7.5
    })

    // Writing Merchandise Total
    firstPage.drawText(String(merchandiseTotal).toString(), {
        x: 515,
        y: 372,
        size: 7.5
    })


    // Writing Dollar Sign
    firstPage.drawText("$", {
        x: 510,
        y: 330,
        size: 7.5
    })

    // Writing Invoice Total
    firstPage.drawText(invoiceTotal.toString(), {
        x: 515,
        y: 330,
        size: 7.5
    })

    // Writing Dollar Sign
    firstPage.drawText("$", {
        x: 451,
        y: 424,
        size: 8
    })

    firstPage.drawText(unitPrice, {
        x: 455,
        y: 424,
        size: 8.2
    })

    firstPage.drawText("$", {
        x: 541,
        y: 424,
        size: 8
    })

    firstPage.drawText(extNetPrice, {
        x: 546,
        y: 424,
        size: 8.2
    })


    // Writing Dollar Sign
    firstPage.drawText("$", {
        x: 327,
        y: 682,
        size: 7.5
    })

    // Writing invoice total on Header
    firstPage.drawText(invoiceTotalHead.toString(), {
        x: 331,
        y: 682,
        size: 7.5
    })

    // Writing Address
    firstPage.drawText(companyName, {
        x: 30,
        y: 627,
        size: 8.2
    })

    firstPage.drawText(addressLine1, {
        x: 30,
        y: 615,
        size: 8.2
    })
    firstPage.drawText(addressLine2, {
        x: 30,
        y: 605,
        size: 8.2
    })

    // Writing Ship To Company Name 1
    firstPage.drawText(shipCompanyName1, {
        x: 298,
        y: 627,
        size: 8.2
    })

    // Writing Ship To Company Name 2
    firstPage.drawText(shipCompanyName2, {
        x: 298,
        y: 615,
        size: 8.2
    })
    
    // Writing Ship To Shipping Address 1
    firstPage.drawText(shipAddressLine1, {
        x: 298,
        y: 605,
        size: 8.2
    })

    // Writing Ship To Shipping City
    firstPage.drawText(city, {
        x: 298,
        y: 595,
        size: 8.2
    })
    
    // Writing Ship To Postal Code
    firstPage.drawText(postCode, {
        x: 298,
        y: 583,
        size: 8.2
    })

    // Writing Sold to Block
    firstPage.drawText(companyName, {
        x: 298,
        y: 528,
        size: 8.2
    })

    firstPage.drawText(addressLine1, {
        x: 298,
        y: 517,
        size: 8.2
    })
   
    firstPage.drawText(city, {
        x: 298,
        y: 505,
        size: 8.2
    })

    firstPage.drawText(",", {
        x: 342,
        y: 506,
        size: 8.2
    })
    
    firstPage.drawText(postCode, {
        x: 347,
        y: 506,
        size: 8.2
    })

    firstPage.drawText(qty.toString(), {
        x: 52,
        y: 424,
        size: 8.2
    })

    const pdfBytes = await pdfDoc.save()
    // Ensure the public/pdf directory exists and write the generated PDF there
    try {
        const outDir = path.join(process.cwd(), 'public', 'pdf')
        await fs.mkdir(outDir, { recursive: true })
        const outPath = path.join(outDir, 'synnex-invoice.pdf')
        await fs.writeFile(outPath, pdfBytes)
    } catch (err) {
        console.error('Failed to save PDF to public/pdf:', err)
    }
    return new NextResponse(pdfBytes, {
        headers: {
            "Content-Type": "application/pdf",
            "Content-Disposition": "attachment; filename=synnex-invoice.pdf",
        },
    });
}