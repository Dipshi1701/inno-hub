export const DB = {
  users: [
    { username: 'employee', password: '1234', role: 'Basic User', name: 'Employee (Basic)' },
    { username: 'sandrina', password: '1234', role: 'Manager', name: 'Sandrina Clemente' },
    { username: 'reginald', password: '1234', role: 'Manager', name: 'Reginald Poloni' },
    { username: 'joao', password: '1234', role: 'Admin', name: 'Joao Santos' },
    { username: 'patricia', password: '1234', role: 'Compliance Officer', name: 'Patricia Ferreira' },
    { username: 'stephen', password: '1234', role: 'Trainer', name: 'Stephen Mathews' },
    { username: 'dipshi', password: '1234', role: 'R&D / Innovation', name: 'Dipshi Jayaswal' },
    { username: 'leon', password: '1234', role: 'R&D / Innovation', name: 'Leon Dias' },
    { username: 'itops', password: '1234', role: 'IT Operations', name: 'IT Operations' },
  ],
  tags: ['Approved','In Review','Internal Only','Restricted','Legacy','Experimental'],
  tools: [
    { id: 1, name: 'GPT-4o Mini (Vendor)', owner:'Vendor', tag:'Approved', desc:'General QA assistant with guardrails', lastAudit:'2025-08-12' },
    { id: 2, name: 'Alpha RAG Search', owner:'Internal', tag:'In Review', desc:'Indexed ViiV content with grounding', lastAudit:'2025-10-01' },
    { id: 3, name: 'Image Redactor', owner:'Internal', tag:'Internal Only', desc:'Removes PHI from images', lastAudit:'2025-06-20' },
    { id: 4, name: 'VoiceBot (Soul Machines)', owner:'Vendor+Internal', tag:'Experimental', desc:'Avatar + orchestrator POC', lastAudit:'2025-09-28' },
    { id: 5, name: 'Auto‑Summarizer', owner:'Vendor', tag:'Legacy', desc:'Old summarization plugin', lastAudit:'2024-11-10' },
    { id: 6, name: 'Email Classifier', owner:'Internal', tag:'Restricted', desc:'Routes tickets using PII models', lastAudit:'2025-08-05' },
    { id: 7, name: 'Moderna Intake Checker', owner:'Internal', tag:'In Review', desc:'Automated intake checks', lastAudit:'2025-10-03' },
    { id: 8, name: 'Training Sandbox', owner:'Internal', tag:'Approved', desc:'Safe playground for staff training', lastAudit:'2025-07-19' },
  ],
  demos: [
    { id: 'd1', title:'Medical Info RAG', type:'Pharma use case', guardrails:'Citations + auditing' },
    { id: 'd2', title:'Adverse Event Classifier', type:'Compliance', guardrails:'Auto redaction + logs' },
    { id: 'd3', title:'Triage Chat Flow', type:'Contact Center', guardrails:'Escalation rules' },
  ],
  courses: [
    { id:'c1', title:'AI Literacy 101', level:'Beginner', length:'45 min' },
    { id:'c2', title:'Responsible AI in Pharma', level:'Intermediate', length:'60 min' },
    { id:'c3', title:'Prompt Engineering Lab', level:'Hands‑on', length:'75 min' },
  ],
  auditTrails: [
    { id:'a1', tool:'Alpha RAG Search', event:'Policy change', date:'2025-10-03', by:'Patricia' },
    { id:'a2', tool:'Email Classifier', event:'PII access reviewed', date:'2025-08-05', by:'Joao' },
    { id:'a3', tool:'VoiceBot (Soul Machines)', event:'New connector', date:'2025-09-28', by:'Dipshi' },
  ],
  flagged: [
    { id:'f1', tool:'Email Classifier', reason:'PII scope unclear', severity:'High' },
    { id:'f2', tool:'Auto‑Summarizer', reason:'Outdated model', severity:'Medium' },
  ],
  trendingTopics: [
    {
      id: 1,
      title: 'Multimodal AI Models',
      description: 'AI systems that can process text, images, and audio simultaneously are revolutionizing how we interact with technology.',
      tags: ['LLM', 'Vision', 'Audio'],
      trend: 45,
      category: 'Technology'
    },
    {
      id: 2,
      title: 'AI Agents & Automation',
      description: 'Autonomous AI agents that can perform complex tasks and make decisions are becoming mainstream in enterprise applications.',
      tags: ['Automation', 'Agents', 'RPA'],
      trend: 38,
      category: 'Enterprise'
    },
    {
      id: 3,
      title: 'Responsible AI & Ethics',
      description: 'Focus on fairness, transparency, and bias mitigation in AI systems is now a top priority for organizations.',
      tags: ['Ethics', 'Compliance', 'Governance'],
      trend: 32,
      category: 'Governance'
    },
    {
      id: 4,
      title: 'Retrieval-Augmented Generation (RAG)',
      description: 'RAG systems combine LLMs with external knowledge bases to provide accurate, up-to-date information with citations.',
      tags: ['RAG', 'LLM', 'Knowledge'],
      trend: 28,
      category: 'Technology'
    },
    {
      id: 5,
      title: 'AI in Healthcare & Pharma',
      description: 'AI applications in drug discovery, clinical trials, and patient care are transforming the pharmaceutical industry.',
      tags: ['Healthcare', 'Pharma', 'Clinical'],
      trend: 25,
      category: 'Industry'
    }
  ],
  aiInsights: [
    {
      id: 1,
      type: 'tip',
      content: 'Start with "GPT-4o Mini" for general questions. It\'s approved for most use cases and has built-in safety guardrails.',
      category: 'Tools',
      icon: '💡'
    },
    {
      id: 2,
      type: 'info',
      content: '85% of users complete their first AI training course within 2 weeks. Start your learning journey today!',
      category: 'Training',
      icon: '📚'
    },
    {
      id: 3,
      type: 'best-practice',
      content: 'Always cite sources when using AI-generated content. Check the compliance guidelines for more details.',
      category: 'Compliance',
      icon: '✅'
    },
    {
      id: 4,
      type: 'tip',
      content: 'Use the Training Sandbox to practice with AI tools in a safe environment before using them in production.',
      category: 'Tools',
      icon: '🎯'
    },
    {
      id: 5,
      type: 'info',
      content: 'Request access to additional tools through the Access page. Most requests are approved within 2-3 business days.',
      category: 'Access',
      icon: '🔐'
    }
  ],
}

export const PERM = {
  'Basic User': {
    tags: ['Approved'],
    routes: ['Dashboard','Tools','Training'],
  },
  'Manager': {
    tags: ['Approved','In Review'],
    routes: ['Dashboard','Tools','Demos','Training','Access','Compliance']
  },
  'Admin': {
    tags: DB.tags,
    routes: ['Dashboard','Tools','Demos','Compliance','Training','Access'],
  },
  'Compliance Officer': {
    tags: ['Approved','In Review','Internal Only','Restricted','Legacy','Experimental'],
    routes: ['Dashboard','Compliance','Tools'],
  },
  'Trainer': {
    tags: ['Approved','Experimental'],
    routes: ['Dashboard','Tools','Demos','Training'],
  },
  'R&D / Innovation': {
    tags: ['Approved','Internal Only','Experimental','Legacy'],
    routes: ['Dashboard','Tools','Demos'],
  },
  'IT Operations': {
    tags: DB.tags,
    routes: ['Dashboard','Tools','Demos','Compliance','Training','Access'],
  },
}
