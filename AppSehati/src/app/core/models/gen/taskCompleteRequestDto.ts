

export interface VariableInputDto { 
    name?: string;
    value?: string;
}import { VariableInputDto } from './variableInputDto';

export interface TaskCompleteRequestDto { 
    variables?: VariableInputDto[];
}

export interface ZeebeTaskCompleteRequestDto { 
    variables?: Record<string, any>;
}
