using AutoMapper;
using Model.Camunda;

namespace ServiceSehati.Profiles
{
	public class TaskSearchProfile : Profile
	{
		public TaskSearchProfile() 
		{
			CreateMap<TaskSearchResponseDto, TaskSearchResponseCompactDto>();
		}
	}
}
