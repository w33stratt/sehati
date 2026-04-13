using MicrovacWebCore;

namespace Model
{
    public class Kbli : IModel<string>
    {
        public string Id { get; set; }
        public string Category { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public int Year { get; set; }
        public int Status { get; set; }
    }
}
