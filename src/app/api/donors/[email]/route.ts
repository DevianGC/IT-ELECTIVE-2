import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { email: string } }
) {
  try {
    const email = decodeURIComponent(params.email)
    
    const donor = await prisma.donor.findUnique({
      where: { email }
    })

    if (!donor) {
      return NextResponse.json(
        { message: 'Donor not found' },
        { status: 404 }
      )
    }

    // Calculate current eligibility
    let isEligible = true
    if (donor.lastDonation) {
      const daysSinceLastDonation = Math.floor(
        (Date.now() - donor.lastDonation.getTime()) / (1000 * 60 * 60 * 24)
      )
      isEligible = daysSinceLastDonation >= 56
    }

    // Update eligibility if changed
    if (isEligible !== donor.isEligible) {
      await prisma.donor.update({
        where: { id: donor.id },
        data: { isEligible }
      })
    }

    return NextResponse.json({
      ...donor,
      isEligible
    })

  } catch (error) {
    console.error('Get donor error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const donorId = params.id
    const body = await request.json()
    
    const {
      phone,
      address,
      barangay,
      lastDonation,
      emailOptIn
    } = body

    // Calculate eligibility if lastDonation is provided
    let isEligible = true
    let lastDonationDate = null
    
    if (lastDonation) {
      lastDonationDate = new Date(lastDonation)
      const daysSinceLastDonation = Math.floor(
        (Date.now() - lastDonationDate.getTime()) / (1000 * 60 * 60 * 24)
      )
      isEligible = daysSinceLastDonation >= 56
    }

    const updatedDonor = await prisma.donor.update({
      where: { id: donorId },
      data: {
        phone,
        address,
        barangay,
        lastDonation: lastDonationDate,
        isEligible,
        emailOptIn
      }
    })

    return NextResponse.json(updatedDonor)

  } catch (error) {
    console.error('Update donor error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}