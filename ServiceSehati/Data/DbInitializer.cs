using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;
using Model;
using ServiceSehati.Helpers;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;

namespace ServiceSehati.Data
{
    public static class DbInitializer
    {
        public static async Task InitializeAsync(IServiceProvider serviceProvider)
        {
            var context = serviceProvider.GetService<SehatiDbContext>();
            var userManager = serviceProvider.GetService<UserManager<SehatiUser>>();
            var roleManager = serviceProvider.GetService<RoleManager<IdentityRole>>();
            var usernames = new List<string> {
                "admin@admin.com",
            };

            foreach (var userName in usernames)
            {
                context.Database.EnsureCreated();

                if (!context.Users.Any(r => r.UserName == userName))
                {
                    var password = IdentityHelper.GenerateRandomPassword(IdentityHelper.GetPasswordOptions());
                    SehatiUser user = new SehatiUser
                    {
                        UserName = userName,
                        Email = userName,
                        EmailConfirmed = true
                    };
                    var result = await userManager.CreateAsync(user, password);

                    if (result == null)
                        throw new System.InvalidOperationException("can't create user");
                }

                var roleClaimsDictionary = new Dictionary<string, List<KeyValuePair<string, string>>>
                {
                    {
                        "Administrator",
                        new List<KeyValuePair<string, string>>()
                        {
                            new KeyValuePair<string, string>("external", "true"),
                        }
                    },
                };

                foreach (var roleClaims in roleClaimsDictionary)
                {
                    var role = await roleManager.FindByNameAsync(roleClaims.Key);
                    if (role == null)
                    {
                        role = new IdentityRole(roleClaims.Key);
                        await roleManager.CreateAsync(role);

                        foreach (var roleClaim in roleClaims.Value)
                        {
                            var claim = new Claim(roleClaim.Key, roleClaim.Value);
                            await roleManager.AddClaimAsync(role, claim);
                        }
                    }
                }

                var adminUser = await userManager.FindByNameAsync(userName);
                await userManager.AddToRoleAsync(adminUser, "Administrator");
                if (!context.UserClaims.Any(r => r.ClaimType == ClaimTypes.Role && r.ClaimValue == "Administrator"))
                    await userManager.AddClaimAsync(adminUser, new Claim(ClaimTypes.Role, "Administrator"));
            }
        }
    }
}
