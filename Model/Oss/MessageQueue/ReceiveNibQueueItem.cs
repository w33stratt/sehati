using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Oss.MessageQueue
{
    public class ReceiveNibQueueItem
    {
        public string Id { get; set; }
        public string Nib { get; set; }
        public string Data { get; set; }
    }
}
