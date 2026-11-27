DO $$
DECLARE
  galaxy_game_id TEXT;
  daily_english_game_id TEXT;
BEGIN
  SELECT "id" INTO galaxy_game_id
  FROM "Game"
  WHERE "slug" = 'grammar-galaxy';

  SELECT "id" INTO daily_english_game_id
  FROM "Game"
  WHERE "slug" = 'grammar-pro';

  IF galaxy_game_id IS NOT NULL AND daily_english_game_id IS NOT NULL THEN
    UPDATE "GameAttempt"
    SET "gameId" = daily_english_game_id
    WHERE "gameId" = galaxy_game_id;

    DELETE FROM "Game"
    WHERE "id" = galaxy_game_id;

    UPDATE "Game"
    SET "title" = 'Daily English',
        "domain" = 'language-english',
        "entryPath" = 'grammar-pro.html'
    WHERE "id" = daily_english_game_id;
  ELSIF galaxy_game_id IS NOT NULL THEN
    UPDATE "Game"
    SET "slug" = 'grammar-pro',
        "title" = 'Daily English',
        "domain" = 'language-english',
        "entryPath" = 'grammar-pro.html'
    WHERE "id" = galaxy_game_id;
  END IF;
END $$;
