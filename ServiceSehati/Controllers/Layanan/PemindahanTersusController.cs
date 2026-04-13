using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Layanan.TERSUS.Base;
using Model.Layanan.TERSUS.Penyesuaian;
using ServiceSehati.Data;
using ServiceSehati.Security;
using ServiceSehati.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers;

[Produces("application/json")]
[Route("api/v1/tersus/pemindahan")]
[Authorize(Policy = "Bearer")]
public class PemindahanTersusController : CrudControllerAsync<PemindahanTersus, long>
{
    private readonly ILogger<PemindahanTersusController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly UserResolverService userResolverService;

    public PemindahanTersusController(
        SehatiDbContext dbContext,
        ILogger<PemindahanTersusController> logger,
        IAuthorizationService authorizationService,
        UserResolverService userResolverService
        ) : base(dbContext)
    {
        this.logger = logger;
        this.authorizationService = authorizationService;
        this.userResolverService = userResolverService;
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override Task<IList<PemindahanTersus>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override Task<PemindahanTersus> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override async Task<long> PostAsync([FromBody] PemindahanTersus model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var tersusKey = await dbContext.Set<Tersus>()
            .Where(e => e.Id == model.FkTersusId)
            .Select(e => e.Key)
            .FirstAsync();

        var existingPemindahan = await dbContext.Set<PemindahanTersus>()
            .FirstOrDefaultAsync(e => e.FkCompanyId == model.FkCompanyId && e.Tersus.Key == tersusKey);

        if (existingPemindahan != null)
            throw new BadRequestException("Sudah ada pemindahan untuk tersus tersebut.");

        model.Token = Guid.NewGuid().ToString("N");

        // EXPIRES AT UTC 0:00:00 or WIB 7:00:00 + 7 Days
        var expiredAt = DateTime.UtcNow.AddDays(7);
        model.ExpiredAt = new DateTime(expiredAt.Year, expiredAt.Month, expiredAt.Day, 0, 0, 0, DateTimeKind.Utc);

        dbContext.Add(model);
        await dbContext.SaveChangesAsync();
        return model.Id;
    }

    public override async Task<long> PutAsync([FromBody] PemindahanTersus model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var pemindahanTersus = await dbContext.Set<PemindahanTersus>()
            .FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, pemindahanTersus, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        dbContext.Remove(pemindahanTersus);
        await dbContext.SaveChangesAsync();

        return pemindahanTersus.Id;
    }

    [HttpGet("{id}/generate")]
    public async Task<string> GenerateAsync(long id)
    {
        var pemindahanTersus = await dbContext.Set<PemindahanTersus>()
            .FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, pemindahanTersus, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        pemindahanTersus.Token = Guid.NewGuid().ToString("N");

        // EXPIRES AT UTC 0:00:00 or WIB 7:00:00 + 7 Days
        var expiredAt = DateTime.UtcNow.AddDays(7);
        pemindahanTersus.ExpiredAt = new DateTime(expiredAt.Year, expiredAt.Month, expiredAt.Day, 0, 0, 0, DateTimeKind.Utc);

        await dbContext.SaveChangesAsync();
        return pemindahanTersus.Token;
    }

    protected override Task<IQueryable<PemindahanTersus>> ApplyQueryAsync(IQueryable<PemindahanTersus> query)
    {
        var queryType = GetQueryString<string>("queryType");
        if (queryType == "full")
            query = ApplyCompleteQuery(query);
        else if (queryType == "list")
            query = ApplyListQuery(query);

        query = ApplyRoleFilter(query);

        query = query.AsNoTracking();

        return base.ApplyQueryAsync(query);
    }

    protected IQueryable<PemindahanTersus> ApplyListQuery(IQueryable<PemindahanTersus> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Tersus).ThenInclude(e => e.Region);

        return query;
    }

    protected IQueryable<PemindahanTersus> ApplyCompleteQuery(IQueryable<PemindahanTersus> query)
    {
        query = query
           .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tersus).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
           .Include(e => e.Tersus).ThenInclude(e => e.Terminal)
           .Include(e => e.Tersus).ThenInclude(e => e.PortAuthority)
           .Include(e => e.Tersus).ThenInclude(e => e.NavigationDistrict)
           .Include(e => e.Tersus).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tersus).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
           .Include(e => e.Tersus).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
           .Include(e => e.Tersus).ThenInclude(e => e.TersusKblis).ThenInclude(e => e.Kbli)
           .Include(e => e.Tersus).ThenInclude(e => e.LandWorkAreas)
           .Include(e => e.Tersus).ThenInclude(e => e.WaterWorkAreas)
           .Include(e => e.Tersus).ThenInclude(e => e.PortInterestAreas)
           .Include(e => e.Tersus).ThenInclude(e => e.BreakWaterCoordinates);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<PemindahanTersus> ApplyRoleFilter(IQueryable<PemindahanTersus> query)
    {
        var nib = userResolverService.GetNib();
        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);

        return query;
    }
}
