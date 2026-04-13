import { BaseEntity } from './baseEntity';

export interface Faq extends BaseEntity<number> { 
    question?: string;
    answer?: string;
    isPublished?: boolean;
    order?: number;
}
