import { Story } from '../data/stories';

const BACKEND_URL = '/api/chat';

// Fallback rule-based system for when AI API is not available
const getFallbackAnswer = (question: string, story: Story): string => {
  const lowerQuestion = question.toLowerCase();
  const lowerBottom = story.bottom.toLowerCase();
  
  // Check if question content is related to the bottom
  if (lowerBottom.includes(lowerQuestion) || lowerQuestion.includes(lowerBottom)) {
    return '是';
  }
  
  // Check for common negative patterns
  if (lowerQuestion.includes('谋杀') || lowerQuestion.includes('自杀') || lowerQuestion.includes('死亡')) {
    if (lowerBottom.includes('死')) {
      return '是';
    } else {
      return '否';
    }
  }
  
  // Default to 无关 if no match
  return '无关';
};

export const askAI = async (question: string, story: Story): Promise<string> => {
  console.log('Calling backend API:', BACKEND_URL);
  console.log('Question:', question);
  console.log('Story:', story);

  try {
    const response = await fetch(`${BACKEND_URL}?question=${encodeURIComponent(question)}&story=${encodeURIComponent(JSON.stringify(story))}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error('Backend API request failed:', errorData.error || `status ${response.status}`);
      // Use fallback on API error
      console.log('Using fallback answer system due to backend API error');
      return getFallbackAnswer(question, story);
    }

    const data = await response.json();
    console.log('Backend API Response:', JSON.stringify(data, null, 2));
    
    if (data.status === 'error') {
      console.error('Backend API returned error:', data.error);
      // Use fallback on error response
      console.log('Using fallback answer system due to backend error');
      return getFallbackAnswer(question, story);
    }
    
    const answer = data.answer?.trim() || '';
    console.log('Backend AI Answer:', answer);

    // Validate answer
    const validAnswers = ['是', '否', '无关'];
    if (!validAnswers.includes(answer)) {
      console.log('Invalid AI answer from backend, using fallback');
      return getFallbackAnswer(question, story);
    }

    return answer;
  } catch (error) {
    console.error('Error calling backend API:', error);
    // Use fallback on any error
    console.log('Using fallback answer system due to error');
    return getFallbackAnswer(question, story);
  }
};