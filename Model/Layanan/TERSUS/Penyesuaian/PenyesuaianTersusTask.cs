using MicrovacWebCore;

namespace Model.Layanan.TERSUS.Penyesuaian
{
    public class PenyesuaianTersusTask : IConstant
    {
        public const string EvaluatorApproval = "tersus_py_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tersus_py_ut_coordinator_approval_001";
        public const string KasubditApproval = "tersus_py_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tersus_py_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tersus_py_ut_kabag_hukum_approval_001";
        public const string PaidMessage = "tersus_py_msg_wait_for_payment_001";

        // SERVICE TASK
        public const string GenerateBillingCode = "tersus_py_st_generate_billing_code_001";
        public const string GenerateInvoice = "tersus_py_st_generate_invoice_001";
        public const string Finalize = "tersus_py_st_finalize_001";
    }
}
