package com.example.loto.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.TypeConverters
import com.example.loto.data.model.*

@Database(entities = [Client::class, Visit::class, Area::class, Photo::class, Product::class], version = 1, exportSchema = false)
@TypeConverters(Converters::class)
abstract class LotoDatabase : RoomDatabase() {

    abstract fun clientDao(): ClientDao
    abstract fun visitDao(): VisitDao
    abstract fun areaDao(): AreaDao
    abstract fun photoDao(): PhotoDao
    abstract fun productDao(): ProductDao

    companion object {
        @Volatile
        private var INSTANCE: LotoDatabase? = null

        fun getDatabase(context: Context): LotoDatabase {
            return INSTANCE ?: synchronized(this) {
                val instance = Room.databaseBuilder(
                    context.applicationContext,
                    LotoDatabase::class.java,
                    "loto_database"
                ).build()
                INSTANCE = instance
                instance
            }
        }
    }
}
