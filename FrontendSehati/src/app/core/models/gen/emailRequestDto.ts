

export interface EmailRequestDto { 
    from?: string;
    to?: string;
    title?: string;
    body?: string;
    attachments?: Record<string, string>;
}
