

export interface ICamundaModel<TStatus> { 
    processInstanceKey?: number | null;
    processInstanceVersion?: number | null;
    taskId?: string;
    lastStatus?: TStatus;
}
