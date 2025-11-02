import { PoliticSummary } from '@modules/politicsSummaries/infra/typeprisma/entities/PoliticSummary';
import { Exclude } from 'class-transformer';

class PoliticSummaryItem {
  id: string;
  description: string;
  status: boolean;

  politic_summary_id: string;
  politic_summary: PoliticSummary;

  @Exclude()
  created_at: Date;
  updated_at: Date;
}

export { PoliticSummaryItem };
