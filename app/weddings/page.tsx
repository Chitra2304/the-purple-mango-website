import { permanentRedirect } from 'next/navigation'

export default function WeddingsRedirect() {
  permanentRedirect('/events')
}
