using MicrovacWebCore;

namespace Model.Layanan.TUKS.Penyesuaian
{
    public class PenyesuaianTuksTask : IConstant
    {
        public const string EvaluatorApproval = "tuks_py_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tuks_py_ut_coordinator_approval_001";
        public const string KasubditApproval = "tuks_py_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tuks_py_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tuks_py_ut_kabag_hukum_approval_001";
        public const string PaidMessage = "tuks_py_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "tuks_py_st_generate_billing_code_001";
        public const string GenerateInvoice = "tuks_py_st_generate_invoice_001";
        public const string Finalize = "tuks_py_st_finalize_001";
    }
}
