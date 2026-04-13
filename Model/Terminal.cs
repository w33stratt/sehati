using MicrovacWebCore;
using System.ComponentModel.DataAnnotations.Schema;

namespace Model
{
    public class Terminal : IModel<string>
    {
        public string Id { get; set; }
        public string Code { get; set; }
        public string Name { get; set; }

        [ForeignKey(nameof(FkPortId))]
        public Port Port { get; set; }
        public string FkPortId { get; set; }
    }
}
