CREATE TABLE IF NOT EXISTS shop_settings (
 id INTEGER PRIMARY KEY CHECK(id=1), version INTEGER NOT NULL, data TEXT NOT NULL
);
INSERT OR IGNORE INTO shop_settings VALUES (1,1,'{"prices":[300,500,1000,229,219,199,219,295],"live":false,"title":"","message":"","start":"","end":"","product":0}');
CREATE TABLE IF NOT EXISTS shop_attempts (bucket TEXT PRIMARY KEY, hits INTEGER NOT NULL, expires INTEGER NOT NULL);

