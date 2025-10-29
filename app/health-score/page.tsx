import type { Metadata } from 'next';
import { HealthScoreAssessment } from '@/components/forms/health-score-assessment';

export const metadata: Metadata = {
  title: 'Ramply Health Score Assessment | Ramply Work',
  description:
    'Assess business health across 16 industries with Ramply Work. Receive a personalized score, actionable recommendations, and a shareable PDF report.'
};

export default function HealthScorePage() {
  return (
    <div className="px-4 py-10 md:px-6">
      <div className="mx-auto w-full max-w-5xl">
        <HealthScoreAssessment />
      </div>
    </div>
  );
}
