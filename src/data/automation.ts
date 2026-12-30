export interface AutomationProject {
  id: string;
  code: string;
  title: string;
  platform: string;
  status: 'Learning / Development' | 'Ongoing Learning';
  description: string;
  capabilities: string[];
  githubUrl?: string;
}

export const AUTOMATION_PROJECTS: AutomationProject[] = [
  {
    id: 'whatsapp-ai-agent',
    code: 'AUTOMATION 01',
    title: 'WhatsApp AI Agent',
    platform: 'n8n',
    status: 'Learning / Development',
    description:
      'An AI-assisted WhatsApp automation workflow exploring automated message handling and intelligent responses.',
    capabilities: [
      'Message automation',
      'AI Agent integration',
      'Webhook communication',
      'Workflow execution',
      'API integration',
    ],
    // Add verified workflow JSON repository URL once published
  },
  {
    id: 'ai-chatbot-n8n',
    code: 'AUTOMATION 02',
    title: 'AI Chatbot Using n8n',
    platform: 'n8n',
    status: 'Learning / Development',
    description:
      'A chatbot connecting a website interface with n8n through a webhook to process incoming messages and return AI-generated responses.',
    capabilities: [
      'Chat interface',
      'Webhook integration',
      'Message processing',
      'AI response generation',
      'Automated response delivery',
    ],
  },
  {
    id: 'custom-workflow-automation',
    code: 'AUTOMATION 03',
    title: 'Custom Workflow Automation',
    platform: 'n8n',
    status: 'Ongoing Learning',
    description:
      'Ongoing hands-on practice building trigger-driven workflows that connect APIs, webhooks, conditional branching, and automated notifications.',
    capabilities: [
      'HTTP Request',
      'Webhooks',
      'Trigger-based workflows',
      'API integration',
      'Conditional logic',
      'Automated notifications',
    ],
  },
];
