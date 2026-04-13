using MicrovacWebCore;

namespace Model.Layanan.Salvage
{
    public class SalvageTask : IConstant
    {
        // USER TASK
        public const string EvaluatorApproval = "salvage_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "salvage_ut_coordinator_approval_001";
        public const string KasubditApproval = "salvage_ut_kasubdit_approval_001";
        public const string DirekturApproval = "salvage_ut_direktur_approval_001";
        public const string PaidMessage = "salvage_msg_wait_for_payment_001";

        public const string GenerateBillingCode = "salvage_st_generate_billing_code_001";
        public const string GenerateInvoice = "salvage_st_generate_invoice_001";
        public const string GenerateReceipt = "salvage_st_finalize_001";
        public const string Reject = "salvage_st_reject_001";
    }
}
