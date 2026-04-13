using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging;
using MicrovacWebCore;
using MicrovacWebCore.Exceptions;
using Model;
using Model.Layanan.TUKS.Base;
using Model.Layanan.TUKS.Penyesuaian;
using ServiceSehati.Data;
using ServiceSehati.Security;
using ServiceSehati.Services;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace ServiceSehati.Controllers;

[Produces("application/json")]
[Route("api/v1/tuks/pemindahan")]
[Authorize(Policy = "Bearer")]
public class PemindahanTuksController : CrudControllerAsync<PemindahanTuks, long>
{
    private readonly ILogger<PemindahanTuksController> logger;
    private readonly IAuthorizationService authorizationService;
    private readonly UserResolverService userResolverService;

    public PemindahanTuksController(
        SehatiDbContext dbContext,
        ILogger<PemindahanTuksController> logger,
        IAuthorizationService authorizationService,
        UserResolverService userResolverService
        ) : base(dbContext)
    {
        this.logger = logger;
        this.authorizationService = authorizationService;
        this.userResolverService = userResolverService;
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override Task<IList<PemindahanTuks>> GetAllAsync()
    {
        return base.GetAllAsync();
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override Task<long> CountAsync()
    {
        return base.CountAsync();
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override Task<PemindahanTuks> GetAsync(long id)
    {
        return base.GetAsync(id);
    }

    [Authorize(Policy = SehatiRole.Company)]
    public override async Task<long> PostAsync([FromBody] PemindahanTuks model)
    {
        var authorizationResult = await authorizationService.AuthorizeAsync(User, model, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        var tuksKey = await dbContext.Set<Tuks>()
            .Where(e => e.Id == model.FkTuksId)
            .Select(e => e.Key)
            .FirstAsync();

        var existingPemindahan = await dbContext.Set<PemindahanTuks>()
            .FirstOrDefaultAsync(e => e.FkCompanyId == model.FkCompanyId && e.Tuks.Key == tuksKey);

        if (existingPemindahan != null)
            throw new BadRequestException("Sudah ada pemindahan untuk tuks tersebut.");

        model.Token = Guid.NewGuid().ToString("N");

        // EXPIRES AT UTC 0:00:00 or WIB 7:00:00 + 7 Days
        var expiredAt = DateTime.UtcNow.AddDays(7);
        model.ExpiredAt = new DateTime(expiredAt.Year, expiredAt.Month, expiredAt.Day, 0, 0, 0, DateTimeKind.Utc);

        dbContext.Add(model);
        await dbContext.SaveChangesAsync();
        return model.Id;
    }

    public override async Task<long> PutAsync([FromBody] PemindahanTuks model)
    {
        throw new NotImplementedException();
    }

    public override async Task<long> DeleteAsync(long id)
    {
        var pemindahanTuks = await dbContext.Set<PemindahanTuks>()
            .FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, pemindahanTuks, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        dbContext.Remove(pemindahanTuks);
        await dbContext.SaveChangesAsync();

        return pemindahanTuks.Id;
    }

    [HttpGet("{id}/generate")]
    public async Task<string> GenerateAsync(long id)
    {
        var pemindahanTuks = await dbContext.Set<PemindahanTuks>()
            .FirstAsync(e => e.Id == id);

        var authorizationResult = await authorizationService.AuthorizeAsync(User, pemindahanTuks, new ManageModelHasCompanyRequirement());
        if (!authorizationResult.Succeeded)
            throw new ForbiddenException();

        pemindahanTuks.Token = Guid.NewGuid().ToString("N");

        // EXPIRES AT UTC 0:00:00 or WIB 7:00:00 + 7 Days
        var expiredAt = DateTime.UtcNow.AddDays(7);
        pemindahanTuks.ExpiredAt = new DateTime(expiredAt.Year, expiredAt.Month, expiredAt.Day, 0, 0, 0, DateTimeKind.Utc);

        await dbContext.SaveChangesAsync();
        return pemindahanTuks.Token;
    }

    protected override Task<IQueryable<PemindahanTuks>> ApplyQueryAsync(IQueryable<PemindahanTuks> query)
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

    protected IQueryable<PemindahanTuks> ApplyListQuery(IQueryable<PemindahanTuks> query)
    {
        query = query
            .Include(e => e.Company)
            .Include(e => e.Tuks).ThenInclude(e => e.Region);

        return query;
    }

    protected IQueryable<PemindahanTuks> ApplyCompleteQuery(IQueryable<PemindahanTuks> query)
    {
        query = query
           .Include(e => e.Company).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Owner).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tuks).ThenInclude(e => e.Port).ThenInclude(e => e.Region).ThenInclude(e => e.Parent)
           .Include(e => e.Tuks).ThenInclude(e => e.Terminal)
           .Include(e => e.Tuks).ThenInclude(e => e.PortAuthority)
           .Include(e => e.Tuks).ThenInclude(e => e.NavigationDistrict)
           .Include(e => e.Tuks).ThenInclude(e => e.Region).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tuks).ThenInclude(e => e.ProjectRegion).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent).ThenInclude(e => e.Parent)
           .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.DockCoordinates)
           .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Infos)
           .Include(e => e.Tuks).ThenInclude(e => e.TuksDocks).ThenInclude(e => e.Dock).ThenInclude(e => e.Type)
           .Include(e => e.Tuks).ThenInclude(e => e.Documents).ThenInclude(e => e.Upload)
           .Include(e => e.Tuks).ThenInclude(e => e.TuksKblis).ThenInclude(e => e.Kbli)
           .Include(e => e.Tuks).ThenInclude(e => e.BreakWaterCoordinates);

        query = query.AsSplitQuery();

        return query;
    }

    protected IQueryable<PemindahanTuks> ApplyRoleFilter(IQueryable<PemindahanTuks> query)
    {
        var nib = userResolverService.GetNib();
        if (!string.IsNullOrWhiteSpace(nib))
            query = query.Where(e => e.FkOwnerId == nib);

        return query;
    }
}
