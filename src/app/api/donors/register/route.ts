import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'
import { BloodType } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      email,
      firstName,
      lastName,
      phone,
      address,
      barangay,
      bloodType,
      birthDate,
      lastDonation,
      emailOptIn
    } = body

    // Validate required fields
    if (!email || !firstName || !lastName || !phone || !address || !barangay || !bloodType || !birthDate) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if donor already exists
    const existingDonor = await prisma.donor.findUnique({
      where: { email }
    })

    if (existingDonor) {
      return NextResponse.json(
        { message: 'A donor with this email already exists' },
        { status: 409 }
      )
    }

    // Calculate age and eligibility
    const birthDateTime = new Date(birthDate)
    const age = Math.floor((Date.now() - birthDateTime.getTime()) / (1000 * 60 * 60 * 24 * 365.25))
    
    if (age < 18 || age > 65) {
      return NextResponse.json(
        { message: 'Donor must be between 18 and 65 years old' },
        { status: 400 }
      )
    }

    // Check eligibility based on last donation
    let isEligible = true
    let lastDonationDate = null
    
    if (lastDonation) {
      lastDonationDate = new Date(lastDonation)
      const daysSinceLastDonation = Math.floor((Date.now() - lastDonationDate.getTime()) / (1000 * 60 * 60 * 24))
      isEligible = daysSinceLastDonation >= 56 // 8 weeks minimum interval
    }

    // Create new donor
    const donor = await prisma.donor.create({
      data: {
        email,
        firstName,
        lastName,
        phone,
        address,
        barangay,
        bloodType: bloodType as BloodType,
        birthDate: birthDateTime,
        lastDonation: lastDonationDate,
        isEligible,
        emailOptIn: emailOptIn ?? true
      }
    })

    // Remove sensitive data from response
    const { id, ...donorData } = donor
    
    return NextResponse.json({
      message: 'Donor registered successfully',
      donor: donorData
    })

  } catch (error) {
    console.error('Donor registration error:', error)
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    )
  }
}