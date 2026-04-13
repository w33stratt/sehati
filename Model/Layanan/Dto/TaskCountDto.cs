using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Model.Layanan.Dto
{
	public class TaskCountDto
	{
		public long Type { get; set; }
		public long Count { get; set; }
		public List<TaskDetailCountDto> Details { get; set; }
	}


}
