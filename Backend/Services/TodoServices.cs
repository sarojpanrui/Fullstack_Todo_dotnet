using TodoApp.Models;
using Microsoft.Extensions.Options;
using MongoDB.Driver;
using TodoApp.Config;
using MongoDB.Bson;

namespace TodoApp.Services
{



    public class TodoServices
    {
        private readonly IMongoCollection<TodoCollection> _TodoCollection;

        public TodoServices(
            IOptions<TodoDatabaseSettings> TodoDatabaseSettings)
        {
            var mongoClient = new MongoClient(
                TodoDatabaseSettings.Value.ConnectionString);

            var mongoDatabase = mongoClient.GetDatabase(
                TodoDatabaseSettings.Value.DatabaseName);

            _TodoCollection = mongoDatabase.GetCollection<TodoCollection>(
                TodoDatabaseSettings.Value.TodoCollection);


            try
            {
                var result = mongoDatabase.RunCommandAsync((Command<BsonDocument>)"{ping:1}").Result;
                Console.WriteLine(" MongoDB connection established.");
            }
            catch (Exception ex)
            {
                Console.WriteLine($" MongoDB connection failed: {ex.Message}");
            }
        }


        public async Task<List<TodoCollection>> GetTodos()
        {
            return await _TodoCollection.Find(todo => true).ToListAsync();
        }

        public async Task AddTodo(TodoCollection todo)
        {
            await _TodoCollection.InsertOneAsync(todo);
        }


        public async Task UpdateTodo(string id, TodoCollection updatetodo)
        {
            updatetodo.Id = id;
            await _TodoCollection.ReplaceOneAsync(todo => todo.Id == id, updatetodo);
        }


        public async Task Delete(string id)
        {
            await _TodoCollection.DeleteOneAsync(todo => todo.Id == id);
        }


        public async Task<TodoCollection> GetById(string id)
        {
            return await _TodoCollection.Find(todo => todo.Id == id).FirstOrDefaultAsync();
        }


        public async Task<List<TodoCollection>> GetByPriority(priority priority)
        {
            return await _TodoCollection.Find(todo => todo.priority == priority).ToListAsync();
        }

        public async Task<List<TodoCollection>> GetByStatus(status status)
        {
            return await _TodoCollection.Find(todo => todo.status == status).ToListAsync();
        }




    }

}
