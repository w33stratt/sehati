using Model.Common;

namespace Model.Portal
{
    public class Faq : BaseEntity<long>
    {
        public string Question { get; set; }
        public string Answer { get; set; }
        public bool IsPublished { get; set; }
        public int Order { get; set; }
    }
}
