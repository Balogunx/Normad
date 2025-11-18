import { IFAQ } from "@/types";
import { siteDetails } from "./siteDetails";

export const faqs: IFAQ[] = [
    {
        question: `Is ${siteDetails.siteName} secure?`,
        answer:
            'Yes. Normad Apps follow a privacy-first approach: sensitive processing happens on-device whenever possible, data in transit is encrypted (TLS), and optional sync data is stored encrypted at rest. You can opt out of analytics and crash reporting in settings.',
    },
    {
        question: `Can I use ${siteDetails.siteName} across my devices?`,
        answer:
            'Yes — core functionality works fully offline. For cross-device sync, Normad offers an optional encrypted sync that keeps your data private and synced across devices you authorize.',
    },
    {
        question: 'Does QR Box or Normad Scan upload my photos or scans?',
        answer:
            'No. By default, scanning and QR generation are processed locally on your device. Images or scans are not uploaded unless you explicitly choose to share them (for example, when reporting an issue or exporting a file).',
    },
    {
        question: 'How do I share or export a QR code I created?',
        answer:
            'You can copy the QR image to the clipboard, save it as an image file, or share it via the system share sheet. Generated codes are stored locally unless you save or export them.',
    },
    {
        question: 'Where can I get support?',
        answer:
            `For support, feature requests, or privacy questions contact us at support@normadapp.com or use the in-app Help Center. We aim to respond to email requests within 48 hours.`,
    },
];