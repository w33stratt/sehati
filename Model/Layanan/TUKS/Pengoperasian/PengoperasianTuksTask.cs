using MicrovacWebCore;

namespace Model.Layanan.TUKS.Pengoperasian
{
    public class PengoperasianTuksTask : IConstant
    {
        public const string EvaluatorApproval = "tuks_op_ut_evaluator_approval_001";
        public const string CoordinatorApproval = "tuks_op_ut_coordinator_approval_001";
        public const string KasubditApproval = "tuks_op_ut_kasubdit_approval_001";
        public const string DirekturApproval = "tuks_op_ut_direktur_approval_001";
        public const string KabagHukumApproval = "tuks_op_ut_kabag_hukum_approval_001";

        // SERVICE TASK
        public const string Finalize = "tuks_op_st_finalize_001";
    }
}
