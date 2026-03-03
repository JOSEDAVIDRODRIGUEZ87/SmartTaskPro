using Microsoft.EntityFrameworkCore;
using SmartTask.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// --- 1. CONFIGURACIÓN DE CORS (AÑADIR ESTO) ---
builder.Services.AddCors(options => {
    options.AddPolicy("PermitirAngular", policy => {
        policy.AllowAnyOrigin()
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

// CONFIGURACIÓN DE SERVICIOS
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

builder.Services.AddControllers();

var app = builder.Build();

// CONFIGURACIÓN DEL PIPELINE
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// --- 2. ACTIVAR CORS (AÑADIR ESTO ANTES DE MAPCONTROLLERS) ---
app.UseCors("PermitirAngular");

app.MapControllers();

app.Run();