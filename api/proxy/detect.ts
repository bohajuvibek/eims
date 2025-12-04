import { createClient } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_KEY!
)

interface CheckInData {
  student_id: string
  date: string
  device_id: string
  ip_address: string
  check_in_time: string
}

/**
 * Proxy detection system using rule-based logic:
 * 1. Time difference check: Same device checking in for different students within 5 minutes
 * 2. IP + Device check: Same IP and device ID from different students
 * 3. Pattern matching: Frequency of proxy attempts from same device/IP
 */
export async function POST(request: NextRequest) {
  try {
    const data: CheckInData = await request.json()

    // Get all attendance records for the same date
    const { data: allAttendance, error: fetchError } = await supabase
      .from('attendance')
      .select('*')
      .eq('date', data.date)

    if (fetchError) {
      return NextResponse.json({ error: fetchError.message }, { status: 400 })
    }

    let proxyFlag = false
    const reasons: string[] = []

    // Rule 1: Time difference check - Flag if same device within 5 minutes
    const sameDeviceRecords = allAttendance?.filter(
      (record: any) => record.device_id === data.device_id && record.student_id !== data.student_id
    ) || []

    for (const record of sameDeviceRecords) {
      const timeDiff = Math.abs(
        new Date(data.check_in_time).getTime() - new Date(record.check_in_time).getTime()
      ) / 60000 // Convert to minutes

      if (timeDiff < 5) {
        proxyFlag = true
        reasons.push(
          `Same device used by another student (${record.student_id}) ${timeDiff.toFixed(1)} minutes apart`
        )
      }
    }

    // Rule 2: IP + Device combo check
    const sameIPDeviceRecords = allAttendance?.filter(
      (record: any) =>
        record.ip_address === data.ip_address &&
        record.device_id === data.device_id &&
        record.student_id !== data.student_id
    ) || []

    if (sameIPDeviceRecords.length > 0) {
      proxyFlag = true
      reasons.push(
        `Same IP (${data.ip_address}) and device used by another student`
      )
    }

    // Rule 3: Frequency check - Flag if same device has 3+ proxy attempts in a week
    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
    const { data: weekAttendance } = await supabase
      .from('attendance')
      .select('*')
      .eq('device_id', data.device_id)
      .eq('proxy_flag', true)
      .gte('date', sevenDaysAgo)

    if ((weekAttendance?.length || 0) >= 3) {
      proxyFlag = true
      reasons.push(
        `Device flagged ${weekAttendance?.length || 0} times in the past week`
      )
    }

    // Record attendance with proxy flag
    const { error: insertError } = await supabase.from('attendance').insert({
      student_id: data.student_id,
      date: data.date,
      status: 'present',
      proxy_flag: proxyFlag,
      device_id: data.device_id,
      ip_address: data.ip_address,
      check_in_time: data.check_in_time,
    })

    if (insertError) {
      return NextResponse.json({ error: insertError.message }, { status: 400 })
    }

    return NextResponse.json(
      {
        success: true,
        proxy_detected: proxyFlag,
        reasons: proxyFlag ? reasons : [],
        message: proxyFlag ? 'Attendance marked. Proxy detected!' : 'Attendance marked successfully',
      },
      { status: 200 }
    )
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

// GET endpoint to fetch proxy flags for a student
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('student_id')
    const days = parseInt(searchParams.get('days') || '30')

    if (!studentId) {
      return NextResponse.json(
        { error: 'student_id is required' },
        { status: 400 }
      )
    }

    const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString()

    const { data, error } = await supabase
      .from('attendance')
      .select('*')
      .eq('student_id', studentId)
      .eq('proxy_flag', true)
      .gte('date', startDate)
      .order('date', { ascending: false })

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json({
      student_id: studentId,
      proxy_count: data?.length || 0,
      proxy_records: data || [],
      risk_level: (data?.length || 0) > 5 ? 'high' : (data?.length || 0) > 2 ? 'medium' : 'low',
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
