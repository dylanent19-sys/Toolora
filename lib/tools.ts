export type Tool = {
  slug: string; name: string; tagline: string; description: string; category: string;
  pricing: 'Free' | 'Freemium' | 'Paid'; featured?: boolean; website: string;
  affiliateUrl?: string; affiliateProgram?: string; imageUrl?: string; tags: string[];
};

// Replace website / affiliateUrl with your tracked partner links after approval.
export const tools: Tool[] = [
  { slug:'chatgpt', name:'ChatGPT', tagline:'An AI assistant for everyday work and creativity.', description:'Draft content, brainstorm ideas, analyze information, write code and get help with everyday tasks.', category:'Productivity', pricing:'Freemium', featured:true, website:'https://chatgpt.com', tags:['assistant','writing','research'] },
  { slug:'claude', name:'Claude', tagline:'An AI assistant for writing, analysis and coding.', description:'Work through documents, develop ideas, write and analyze with a conversational AI assistant.', category:'Productivity', pricing:'Freemium', website:'https://claude.ai', tags:['assistant','writing','analysis'] },
  { slug:'midjourney', name:'Midjourney', tagline:'Create imaginative images from text prompts.', description:'Generate distinctive AI artwork and visual concepts from descriptive prompts.', category:'Image Generation', pricing:'Paid', website:'https://www.midjourney.com', tags:['art','design','image'] },
  { slug:'canva', name:'Canva', tagline:'Design graphics, presentations and social content.', description:'Create social posts, presentations, marketing materials and other visual content with AI-assisted design features.', category:'Design', pricing:'Freemium', website:'https://www.canva.com', tags:['design','graphics','social media'] },
  { slug:'grammarly', name:'Grammarly', tagline:'Improve clarity, tone and correctness in your writing.', description:'Get writing suggestions for grammar, clarity, tone and communication across everyday workflows.', category:'Writing', pricing:'Freemium', website:'https://www.grammarly.com', tags:['writing','grammar','editing'] },
  { slug:'elevenlabs', name:'ElevenLabs', tagline:'Generate realistic AI voices and audio.', description:'Create voiceovers, speech and audio experiences using AI voice technology.', category:'Audio', pricing:'Freemium', website:'https://elevenlabs.io', tags:['voice','audio','voiceover'] },
  { slug:'runway', name:'Runway', tagline:'Create and edit video with generative AI.', description:'Explore AI-powered video generation and creative editing tools for visual storytelling.', category:'Video', pricing:'Freemium', website:'https://runwayml.com', tags:['video','generation','editing'] },
  { slug:'jasper', name:'Jasper', tagline:'AI content workflows for marketing teams.', description:'Plan and create marketing content with AI writing workflows and brand-focused features.', category:'Marketing', pricing:'Paid', website:'https://www.jasper.ai', tags:['marketing','copywriting','content'] },
  { slug:'perplexity', name:'Perplexity', tagline:'Research questions with AI-powered answers.', description:'Explore topics and research questions through an AI search and answer experience.', category:'Research', pricing:'Freemium', website:'https://www.perplexity.ai', tags:['research','search','answers'] },
  { slug:'pictory', name:'Pictory', tagline:'Turn scripts and content into videos.', description:'Create videos from text and other content using an AI-assisted video workflow.', category:'Video', pricing:'Paid', website:'https://pictory.ai', tags:['video','marketing','scripts'] },
  { slug:'ideogram', name:'Ideogram', tagline:'Generate images and graphic concepts with AI.', description:'Create visual concepts and image variations from text prompts.', category:'Image Generation', pricing:'Freemium', website:'https://ideogram.ai', tags:['image','design','art'] },
  { slug:'notion-ai', name:'Notion AI', tagline:'Bring AI assistance into your workspace.', description:'Use AI features to help write, summarize and organize work in your Notion workspace.', category:'Productivity', pricing:'Paid', website:'https://www.notion.so/product/ai', tags:['productivity','notes','writing'] }
];
export const categories = ['All','Productivity','Writing','Image Generation','Video','Audio','Design','Marketing','Research'];
export function getTool(slug: string) { return tools.find(t => t.slug === slug); }
