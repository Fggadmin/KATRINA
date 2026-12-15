/** Central business identity — keep these values consistent across the site and any payment application. */
export const business = {
  tradingName: "Glam by Katrina Jarreau",
  shortName: "Katrina",
  legalName: "Katrina Jarreau LLC",
  tagline: "Hair care in New Orleans",
  description:
    "Glam by Katrina Jarreau is a professional hairstyling practice based in New Orleans, Louisiana. Katrina provides in-person hair services for clients by appointment, including cuts, color, styling, and special-event looks.",
  email: "hello@katrinanola.com",
  phone: "(504) 555-0188",
  phoneHref: "tel:+15045550188",
  address: {
    line1: "123 Magazine Street, Suite 200",
    city: "New Orleans",
    state: "LA",
    zip: "70130",
    country: "United States",
  },
  /** Update this EIN / registration number with your real Louisiana LLC details before going live. */
  registrationNumber: "LA-LLC-PENDING",
  jurisdiction: "State of Louisiana, United States",
  /** How charges appear on customer card statements — must match your processor application. */
  billingDescriptor: "GLAM BY KATRINA",
  currency: "USD",
  hours: "Tuesday–Saturday, 9:00 AM – 6:00 PM CT",
  founded: "2024",
} as const

export const fullAddress = `${business.address.line1}, ${business.address.city}, ${business.address.state} ${business.address.zip}, ${business.address.country}`

export type Service = {
  id: string
  name: string
  summary: string
  details: string
  price: number
  /** When true, price is a starting amount that may vary by hair length/density. */
  fromPrice?: boolean
  duration: string
  delivery: string
}

export const services: Service[] = [
  {
    id: "cut-style",
    name: "Cut & Style",
    summary: "Consultation, precision cut, wash, and finished style.",
    details:
      "Includes a brief consultation, shampoo, precision cut tailored to your face shape and lifestyle, and a blow-dry finish. Pricing may increase for longer or denser hair; the final amount is confirmed before payment.",
    price: 65,
    fromPrice: true,
    duration: "45–75 minutes",
    delivery: "In person at our New Orleans studio by appointment",
  },
  {
    id: "color",
    name: "Color Service",
    summary: "Single-process color, gloss, or root touch-up with style finish.",
    details:
      "Includes color consultation, application (single-process, gloss, or root retouch), processing time, rinse, conditioner, and a blow-dry style. Foil highlights, balayage, and corrective color are quoted separately after consultation.",
    price: 95,
    fromPrice: true,
    duration: "90–150 minutes",
    delivery: "In person at our New Orleans studio by appointment",
  },
  {
    id: "blowout",
    name: "Blowout & Style",
    summary: "Wash, conditioned blow-dry, and polished finish for everyday or events.",
    details:
      "Includes shampoo, conditioning treatment as needed, and a smooth or voluminous blow-dry finish. Add-ons such as curling or flat-iron styling can be added at the appointment and are priced before payment.",
    price: 45,
    duration: "45–60 minutes",
    delivery: "In person at our New Orleans studio by appointment",
  },
  {
    id: "event",
    name: "Special Event Styling",
    summary: "Updos, soft waves, and formal styles for weddings, parties, and nights out.",
    details:
      "Includes a style consultation (in person or by photo), hair prep, and finished event styling. Bridal party and on-location bookings are available by written quote. A non-refundable deposit may be required to hold the date.",
    price: 85,
    fromPrice: true,
    duration: "60–90 minutes",
    delivery: "In person at our New Orleans studio, or on-location when arranged in writing",
  },
]

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatServicePrice(service: Service): string {
  const amount = formatUsd(service.price)
  return service.fromPrice ? `From ${amount}` : amount
}
