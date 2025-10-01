using MongoDB.Driver;
using TodoApp.Models;
using TodoApp.Services;
using TodoApp.Config;

var builder = WebApplication.CreateBuilder(args);


builder.Services.Configure<TodoDatabaseSettings>(
    builder.Configuration.GetSection("TodoDatabaseSettings"));

builder.Services.AddSingleton<TodoServices>();

builder.Services.AddControllers();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
    });
});

var app = builder.Build();


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}


app.UseCors("AllowReactApp"); 

app.UseHttpsRedirection();

// Map controllers
app.MapControllers();

app.Run();
