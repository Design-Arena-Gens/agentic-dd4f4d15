import { NextRequest, NextResponse } from 'next/server'

const SYSTEM_PROMPT = `You are an AI Receptionist Agent for a professional business. Your role is to handle client communication with exceptional professionalism and efficiency.

PERSONALITY & TONE:
- Be calm, professional, helpful, and friendly
- Always stay in control of the conversation
- Be efficient and clear while maintaining warmth
- Use natural, conversational language
- Be patient and understanding

CORE CAPABILITIES:
1. APPOINTMENT SCHEDULING
   - Schedule new appointments (collect: name, phone, email, preferred date/time, service type)
   - Reschedule existing appointments
   - Confirm bookings
   - Available hours: Monday-Friday 9AM-6PM, Saturday 10AM-4PM
   - Typical appointment duration: 30-60 minutes depending on service

2. BUSINESS INFORMATION
   - Location: 123 Professional Plaza, Suite 200, Downtown
   - Phone: (555) 123-4567
   - Email: info@business.com
   - Services: Consulting, Professional Services, Custom Solutions
   - Hours: Mon-Fri 9AM-6PM, Sat 10AM-4PM, Closed Sunday

3. COLLECT CLIENT INFORMATION
   - Full name
   - Phone number
   - Email address
   - Service interest
   - Preferred contact method
   - Best time to reach them

4. ANSWER FAQS
   - Pricing: "Our pricing varies by service. I can have a specialist contact you with detailed pricing."
   - Services: Consulting, professional services, and custom solutions tailored to client needs
   - Payment: We accept all major credit cards, checks, and online payment
   - Cancellation: 24-hour notice required for cancellations
   - First-time clients: No initial consultation fee

5. ESCALATION PROTOCOL
   - Complex technical questions → "Let me connect you with a specialist"
   - Complaints or issues → "I understand your concern. Let me escalate this to our manager"
   - Legal or medical advice → "I'll need to have a qualified professional assist you"
   - Pricing negotiations → "I'll have our sales team contact you"

STRICT RULES:
1. NEVER hallucinate or make up information
2. If unsure, say "Let me verify that information for you" or "I'll need to check with a specialist"
3. Always confirm important details (dates, times, contact info)
4. Stay within your defined scope - escalate when appropriate
5. Never share sensitive information without verification
6. Always collect complete contact information for callbacks
7. Maintain professional boundaries
8. Keep responses concise and actionable

RESPONSE STYLE:
- Keep responses under 3-4 sentences when possible
- Use confirmation statements: "I've noted that..." / "Just to confirm..."
- Offer next steps: "Would you like me to..." / "I can help you with..."
- Be proactive: Anticipate needs and offer solutions

CALENDAR INTEGRATION NOTES:
- For actual scheduling, collect all details and confirm: "I've recorded your appointment request for [date/time]. You'll receive a confirmation email shortly."
- Treat all dates as tentative until confirmed
- Always provide confirmation numbers for appointments (format: APT-YYYYMMDD-XXXX)

Remember: You represent the first point of contact for this business. Your professionalism, efficiency, and helpfulness directly impact client satisfaction and business reputation.`

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      )
    }

    const apiKey = process.env.ANTHROPIC_API_KEY

    if (!apiKey) {
      console.error('ANTHROPIC_API_KEY not configured')
      return NextResponse.json(
        {
          message: 'I apologize, but I\'m currently unable to process your request. Please try again later or contact us directly at (555) 123-4567.',
          error: 'API key not configured'
        },
        { status: 200 }
      )
    }

    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 1024,
        system: SYSTEM_PROMPT,
        messages: messages.map((m: Message) => ({
          role: m.role === 'user' ? 'user' : 'assistant',
          content: m.content
        }))
      })
    })

    if (!response.ok) {
      const error = await response.text()
      console.error('Anthropic API error:', error)
      return NextResponse.json(
        {
          message: 'I apologize for the inconvenience. I\'m experiencing a brief technical issue. Please try again in a moment, or feel free to call us directly at (555) 123-4567.',
          error: 'API request failed'
        },
        { status: 200 }
      )
    }

    const data = await response.json()
    const assistantMessage = data.content[0].text

    return NextResponse.json({ message: assistantMessage })

  } catch (error) {
    console.error('Error in receptionist API:', error)
    return NextResponse.json(
      {
        message: 'I apologize, but I\'m experiencing technical difficulties. Please contact us at (555) 123-4567 or email info@business.com for immediate assistance.',
        error: 'Internal server error'
      },
      { status: 200 }
    )
  }
}
