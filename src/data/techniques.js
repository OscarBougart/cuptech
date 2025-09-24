export const techniques = [
  {
    id: 1,
    name: "Stirring",
    level: "Beginner",
    description: `A gentle technique to mix cocktails in a mixing glass.\n
Steps:\n
1. Grab a mixing glass and fill it with the required ingredients.\n
2. Add ice cubes — enough to chill but not water down too fast.\n
3. Use a bar spoon to stir gently in a circular motion along the inner wall.\n
4. Stir for 20–30 seconds or until properly chilled.\n
5. Strain into your serving glass.`,
    tools: ["Mixing glass", "Bar spoon", "Strainer", "Ice cubes"],
    tips: ["Keep it smooth — clarity matters here.", "Avoid stirring too vigorously to prevent dilution.", "Always stir along the inner wall of the glass."]
  },
  {
    id: 2,
    name: "Shaking",
    level: "Beginner",
    description: `A vigorous method to chill and aerate ingredients.\n
Steps:\n
1. Add all ingredients to a shaker tin with ice.\n
2. Seal the shaker and hold it tight with both hands.\n
3. Shake vigorously for 10–15 seconds.\n
4. Strain into the glass using a Hawthorne strainer.`,
    tools: ["Shaker tin", "Hawthorne strainer", "Ice cubes"],
    tips: ["Perfect for cocktails with citrus, dairy, or syrups.", "Shake with controlled force — too much will bruise delicate ingredients.", "Hold the shaker tight to avoid spills."]
  },
  {
    id: 3,
    name: "Milk Clarification",
    level: "Advanced",
    description: `Clarifying cocktails using milk proteins.\n
Steps:\n
1. Warm fresh milk slightly and add it to your acidic cocktail mixture.\n
2. Let the milk curdle naturally.\n
3. Strain the liquid carefully through cheesecloth or fine filter.\n
4. The resulting liquid is crystal clear with smooth texture.`,
    tools: ["Fresh milk", "Cheesecloth", "Fine mesh strainer", "Mixing container"],
    tips: ["Patience is key; don’t rush straining or you’ll cloud the clarity.", "Use fresh milk for best results.", "Acidic cocktails work best for natural curdling."]
  },
  {
    id: 4,
    name: "Fat Washing",
    level: "Advanced",
    description: `Infusing spirits with fats, then freezing and straining.\n
Steps:\n
1. Combine your spirit with a fat (bacon, butter, coconut oil, etc.).\n
2. Let it sit at room temperature for 12–24 hours.\n
3. Freeze the mixture so the fat solidifies.\n
4. Strain the spirit carefully to remove the fat.`,
    tools: ["Spirit of choice", "Fat (bacon, butter, coconut oil)", "Strainer", "Freezer"],
    tips: ["Use high-quality fats for clean flavor — low-quality oils taste funky.", "Label your bottles after fat washing.", "Chill before serving for best clarity."]
  },
  {
    id: 5,
    name: "Building",
    level: "Beginner",
    description: `Preparing a drink directly in the serving glass without mixing tools.\n
Steps:\n
1. Select your glass and add ice if needed.\n
2. Pour each ingredient in the proper order.\n
3. Stir gently with a bar spoon if necessary.`,
    tools: ["Serving glass", "Bar spoon", "Ice cubes"],
    tips: ["Classic for tall drinks like gin & tonic or highballs — speed is key.", "Layer ingredients carefully to avoid unwanted mixing.", "Check glass size before pouring ingredients."]
  },
  {
    id: 6,
    name: "Muddling",
    level: "Beginner",
    description: `Crushing herbs or fruits to release flavors and oils.\n
Steps:\n
1. Place herbs or fruits in the bottom of the glass.\n
2. Use a muddler to press gently — twist to release essential oils.\n
3. Avoid pulverizing to bits; you just want flavor, not pulp overload.`,
    tools: ["Muddler", "Glass", "Herbs/Fruits"],
    tips: ["Mint is tricky — bruise, don’t shred, to avoid bitterness.", "Use a gentle twisting motion.", "Clean muddler between uses to avoid flavor contamination."]
  },
  {
    id: 7,
    name: "Double Straining",
    level: "Intermediate",
    description: `Passing a shaken drink through a fine strainer to remove small particles.\n
Steps:\n
1. Shake cocktail with ice.\n
2. Pour through the Hawthorne strainer into a fine mesh or tea strainer.\n
3. Catch tiny ice shards or fruit pulp for a clean drink.`,
    tools: ["Shaker", "Hawthorne strainer", "Fine mesh strainer"],
    tips: ["Essential for shaken cocktails with citrus.", "Keeps texture silky.", "Double-check strainer for tiny ice shards."]
  },
  {
    id: 8,
    name: "Dry Shaking",
    level: "Intermediate",
    description: `Shaking ingredients without ice first to emulsify, then adding ice.\n
Steps:\n
1. Combine all non-ice ingredients in the shaker.\n
2. Shake vigorously for 10–15 seconds.\n
3. Add ice and shake again to chill.`,
    tools: ["Shaker", "Ice cubes"],
    tips: ["Perfect for egg white cocktails — creates luxurious foam.", "Avoid overfilling shaker.", "Use controlled force for smooth texture."]
  },
  {
    id: 9,
    name: "Throwing",
    level: "Intermediate",
    description: `Pouring a cocktail back and forth between two tins to aerate and chill.\n
Steps:\n
1. Fill one shaker with the cocktail.\n
2. Lift and pour into the second shaker from a few inches above.\n
3. Repeat 3–5 times for proper aeration.\n
4. Strain into glass.`,
    tools: ["Two shaker tins", "Ice cubes", "Strainer"],
    tips: ["Great for tiki drinks.", "Adds texture without over-dilution.", "Use steady hands to avoid spills."]
  },
  {
    id: 10,
    name: "Smoking",
    level: "Advanced",
    description: `Adding smoke to a cocktail for aroma and flavor using wood chips.\n
Steps:\n
1. Light your chosen wood chips in a smoker or cloche.\n
2. Trap smoke over your cocktail glass or shaker.\n
3. Pour cocktail into the smoked glass and serve immediately.`,
    tools: ["Wood chips", "Smoker or cloche", "Glass", "Lighter/match"],
    tips: ["Start subtle; smoke overpowers easily.", "Hickory and applewood are bartender favorites.", "Serve immediately for maximum aroma."]
  },
  {
    id: 11,
    name: "Carbonating",
    level: "Advanced",
    description: `Infusing CO₂ into cocktails for a sparkling effect.\n
Steps:\n
1. Use a soda siphon or carbonation tool with your cocktail.\n
2. Follow the manufacturer instructions for proper CO₂ infusion.\n
3. Serve chilled immediately.`,
    tools: ["Soda siphon or carbonation tool", "CO₂ cartridges", "Glassware", "Ice cubes"],
    tips: ["Sweet cocktails can foam — chill well before carbonating.", "Carbonate small batches for better control.", "Use fresh carbonation for visual effect."]
  },
  {
    id: 12,
    name: "Flash Infusion",
    level: "Advanced",
    description: `Using nitrous oxide to rapidly infuse flavors into spirits.\n
Steps:\n
1. Add spirit and flavoring agent to a whipped cream siphon.\n
2. Charge with N₂O and shake gently.\n
3. Release pressure carefully and strain.`,
    tools: ["Whipped cream siphon", "N₂O charger", "Strainer", "Glassware"],
    tips: ["Intense flavors in seconds — perfect for busy bars.", "Do not overfill the siphon.", "Use small amounts of strong flavoring to avoid overpowering."]
  },
  {
    id: 13,
    name: "Layering",
    level: "Beginner",
    description: `Carefully pouring liquids of different densities to form layers.\n
Steps:\n
1. Use a bar spoon held upside down over the glass.\n
2. Pour the heaviest liquid first.\n
3. Slowly pour subsequent liquids over the spoon to float.`,
    tools: ["Bar spoon", "Glassware", "Liquids of different densities"],
    tips: ["Patience and a steady hand make visually stunning drinks.", "Pour slowly to avoid mixing layers.", "Practice with colored liquids for effect."]
  },
  {
    id: 14,
    name: "Rinsing",
    level: "Beginner",
    description: `Coating a glass with a small amount of spirit or liqueur before adding the main drink.\n
Steps:\n
1. Pour a small amount of spirit into the glass.\n
2. Swirl to coat the inside.\n
3. Discard excess if needed.`,
    tools: ["Glassware", "Spirit or liqueur"],
    tips: ["Adds aroma and subtle flavor — classic in martinis.", "Use a minimal amount for balance.", "Swirl gently to coat evenly."]
  },
  {
    id: 15,
    name: "Batching",
    level: "Intermediate",
    description: `Pre-mixing cocktails in larger quantities for speed and consistency.\n
Steps:\n
1. Combine all ingredients in a large container.\n
2. Chill and mix thoroughly.\n
3. Pour into individual glasses when needed.`,
    tools: ["Large container", "Mixing spoon", "Ice", "Glassware"],
    tips: ["Great for parties or high-volume service.", "Label ingredients for safety.", "Stir thoroughly before serving each batch."]
  },
  {
    id: 16,
    name: "Clarified Juice",
    level: "Advanced",
    description: `Removing solids from fresh juice for clarity and longevity.\n
Steps:\n
1. Strain fresh juice through cheesecloth or fine filter.\n
2. Refrigerate until clear.\n
3. Use in cocktails as needed.`,
    tools: ["Cheesecloth", "Fine mesh strainer", "Fresh juice", "Container"],
    tips: ["Looks professional and keeps cocktails smooth.", "Citrus and apple juices shine.", "Filter slowly to preserve flavor."]
  },
  {
    id: 17,
    name: "Fat-Freezing Infusion",
    level: "Advanced",
    description: `A variation of fat washing using low temperatures to separate flavors.\n
Steps:\n
1. Combine spirit with fat and chill in freezer.\n
2. Remove solidified fat after infusion.\n
3. Strain and bottle the flavored spirit.`,
    tools: ["Spirit", "Fat (butter, bacon, etc.)", "Freezer", "Strainer", "Container"],
    tips: ["Clean, fast alternative to traditional fat washing.", "Perfect for cocktail experimentation.", "Use precise measurements for balance."]
  },
  {
    id: 18,
    name: "Nitro-Shaking",
    level: "Advanced",
    description: `Using liquid nitrogen to instantly chill and aerate a cocktail.\n
Steps:\n
1. Pour liquid nitrogen carefully into shaker with ingredients.\n
2. Shake very briefly — extreme caution!\n
3. Serve immediately in heat-safe glass.`,
    tools: ["Liquid nitrogen", "Heat-safe shaker", "Protective gloves", "Glassware"],
    tips: ["Only for experienced bartenders.", "Extreme cold creates dramatic effect.", "Never pour liquid nitrogen directly into serving glass."]
  },
  {
    id: 19,
    name: "Rolling",
    level: "Intermediate",
    description: `Gently pouring the cocktail between two tins to mix without aeration.\n
Steps:\n
1. Pour from one shaker to another repeatedly.\n
2. Avoid splashing to keep drink calm and smooth.`,
    tools: ["Two shaker tins", "Ice", "Glassware"],
    tips: ["Ideal for stirred cocktails with juice.", "Keeps drink integrated without foam.", "Move steadily to avoid over-dilution."]
  },
  {
    id: 20,
    name: "Whip Shaking",
    level: "Intermediate",
    description: `Using less ice and vigorous shaking to create a lighter texture.\n
Steps:\n
1. Add ingredients to shaker with minimal ice.\n
2. Shake vigorously for 10–15 seconds.\n
3. Strain into serving glass.`,
    tools: ["Shaker", "Ice cubes", "Strainer", "Glassware"],
    tips: ["Gives silky texture with airy body.", "Great for citrus or egg-white cocktails.", "Avoid overfilling shaker to allow movement."]
  },
  {
    id: 21,
    name: "Flaming",
    level: "Advanced",
    description: `Igniting a drink’s surface for aroma and dramatic effect.\n
Steps:\n
1. Pour a small amount of high-proof spirit on top.\n
2. Light carefully using a long match or lighter.\n
3. Allow flame to burn briefly, then extinguish safely.`,
    tools: ["High-proof spirit", "Long match or lighter", "Glassware"],
    tips: ["Always keep a fire extinguisher nearby.", "Stunning presentation, use caution.", "Flame should be brief — never leave unattended."]
  },
  {
    id: 22,
    name: "Infusion with Herbs",
    level: "Intermediate",
    description: `Steeping herbs in spirits to impart aroma and flavor.\n
Steps:\n
1. Choose fresh or dried herbs and add to spirit.\n
2. Let sit at room temperature or lightly warm for a few hours.\n
3. Strain before serving.`,
    tools: ["Fresh or dried herbs", "Spirit", "Jar or bottle", "Strainer"],
    tips: ["Start with small amounts; herbs can overpower quickly.", "Use airtight container for best results.", "Experiment with combinations for unique flavors."]
  },
  {
    id: 23,
    name: "Bitters Balancing",
    level: "Intermediate",
    description: `Using bitters to adjust flavor profile of cocktails.\n
Steps:\n
1. Taste cocktail before serving.\n
2. Add drops of bitters gradually.\n
3. Stir and taste until desired balance is reached.`,
    tools: ["Bitters", "Glassware", "Bar spoon"],
    tips: ["Bitters are concentrated — a little goes a long way.", "Taste before adding more.", "Adjust sweetness or acidity along with bitters."]
  },
  {
    id: 24,
    name: "Foaming",
    level: "Advanced",
    description: `Creating a frothy top layer using egg whites or aquafaba.\n
Steps:\n
1. Add egg white or aquafaba to shaker with ingredients.\n
2. Dry shake (without ice) to emulsify.\n
3. Shake again with ice to chill and strain.`,
    tools: ["Egg whites or aquafaba", "Shaker", "Ice", "Strainer", "Glassware"],
    tips: ["Provides silky texture and visually impressive foam.", "Dry shake first for best froth.", "Gently strain to keep foam intact."]
  },
  {
    id: 25,
    name: "Layered Garnishing",
    level: "Beginner",
    description: `Adding decorative layers like fruit or herbs on top.\n
Steps:\n
1. Select garnish appropriate for drink.\n
2. Place carefully on top without disturbing layers.`,
    tools: ["Fruits, herbs, or edible flowers", "Tweezers (optional)", "Glassware"],
    tips: ["Enhances presentation and aroma.", "Handle garnishes gently.", "Experiment with colors for visual effect."]
  },
  {
    id: 26,
    name: "Ice Carving",
    level: "Advanced",
    description: `Shaping ice for aesthetic or functional purposes.\n
Steps:\n
1. Freeze water in molds or carve blocks manually.\n
2. Use carefully in cocktail to slow dilution.`,
    tools: ["Ice molds or blocks", "Ice pick or carving tools", "Gloves for safety"],
    tips: ["Large clear ice is ideal for spirits-forward drinks.", "Work slowly to avoid cracks.", "Use cold gloves to prevent melting."]
  },
  {
    id: 27,
    name: "Herbal Smoking",
    level: "Advanced",
    description: `Adding smoke from herbs like rosemary or thyme.\n
Steps:\n
1. Light a small bundle of dried herbs.\n
2. Trap smoke over the cocktail using a cloche or shaker.\n
3. Serve immediately.`,
    tools: ["Dried herbs", "Lighter or torch", "Cloche or shaker", "Glassware"],
    tips: ["Adds subtle aroma — don’t overdo it.", "Serve immediately for maximum effect.", "Experiment with herb blends."]
  },
  {
    id: 28,
    name: "Carbonation Adjustment",
    level: "Intermediate",
    description: `Tweaking fizz in cocktails.\n
Steps:\n
1. Use soda siphon or sparkling water.\n
2. Adjust CO₂ level according to drink type.`,
    tools: ["Soda siphon", "Carbonated water", "Glassware"],
    tips: ["Lightly carbonated drinks accentuate flavors.", "Avoid over-carbonation to prevent overflow.", "Adjust per ingredient balance."]
  },
  {
    id: 29,
    name: "Ice Ball Creation",
    level: "Intermediate",
    description: `Making spherical ice for cocktails.\n
Steps:\n
1. Use a spherical ice mold.\n
2. Freeze slowly for clarity.\n
3. Serve to reduce dilution in spirit-forward cocktails.`,
    tools: ["Spherical ice mold", "Filtered water", "Freezer"],
    tips: ["Looks fancy and melts slower than cubes.", "Freeze slowly for clear ice.", "Use in premium cocktails for elegance."]
  },
  {
    id: 30,
    name: "Herbal Infused Syrup",
    level: "Intermediate",
    description: `Creating syrups infused with herbs or spices.\n
Steps:\n
1. Boil sugar and water to create simple syrup.\n
2. Add herbs or spices and steep.\n
3. Strain and store.`,
    tools: ["Sugar", "Water", "Herbs or spices", "Saucepan", "Strainer", "Container"],
    tips: ["Use in cocktails to complement spirit flavors.", "Label syrups for clarity.", "Adjust steeping time for intensity."]
  },
  {
    id: 31,
    name: "Layered Ice",
    level: "Intermediate",
    description: `Using ice layers to control dilution and presentation.\n
Steps:\n
1. Pour liquid over partially frozen ice.\n
2. Layer gradually for visual effect.`,
    tools: ["Ice trays", "Filtered water", "Pouring tools", "Glassware"],
    tips: ["Adds flair and control over drink strength.", "Use slow, careful pouring.", "Combine colors for a visual effect."]
  },
  {
    id: 32,
    name: "Nitro-Foam Garnish",
    level: "Advanced",
    description: `Using whipped cream siphon to create foamy garnishes.\n
Steps:\n
1. Mix flavor base with liquid nitrogen or siphon cream.\n
2. Dispense foam on top of cocktail.`,
    tools: ["Whipped cream siphon", "Flavor base", "Liquid nitrogen (optional)", "Glassware"],
    tips: ["Dramatic effect; ensures consistency with texture.", "Use immediately after dispensing.", "Practice control of pressure for foam."]
  },
  {
    id: 33,
    name: "Swizzle",
    level: "Beginner",
    description: `Using a swizzle stick to mix and chill drinks.\n
Steps:\n
1. Place stick in glass with ice and ingredients.\n
2. Spin quickly to combine and chill.`,
    tools: ["Swizzle stick", "Glassware", "Ice"],
    tips: ["Classic in tropical tiki drinks.", "Visually fun — spin confidently.", "Avoid over-mixing."]
  },
  {
    id: 34,
    name: "Spritzing",
    level: "Beginner",
    description: `Adding a light spray of flavor or citrus on top.\n
Steps:\n
1. Use atomizer to spritz essential oils or citrus juice.\n
2. Hold 6–8 inches above drink.`,
    tools: ["Atomizer or spray bottle", "Citrus or flavoring oils", "Glassware"],
    tips: ["Adds aroma without altering volume significantly.", "Spray lightly and evenly.", "Hold a consistent distance from the drink."]
  },
  {
    id: 35,
    name: "Cascading Pour",
    level: "Intermediate",
    description: `Pouring liquid carefully to maintain layers.\n
Steps:\n
1. Use bar spoon or tilted glass.\n
2. Pour slowly for layered cocktails.`,
    tools: ["Bar spoon", "Glassware", "Liquids of different densities"],
    tips: ["Requires patience and steady hand.", "Pour slowly to avoid mixing.", "Practice with colored liquids first."]
  },
  {
    id: 36,
    name: "Hot Infusion",
    level: "Intermediate",
    description: `Infusing spirits or cocktails with heat.\n
Steps:\n
1. Gently heat ingredients in a controlled manner.\n
2. Add to cocktail for warm, aromatic notes.`,
    tools: ["Saucepan", "Spirits", "Glassware", "Thermometer (optional)"],
    tips: ["Perfect for winter cocktails like mulled drinks.", "Avoid overheating alcohol.", "Stir gently while heating."]
  },
  {
    id: 37,
    name: "Quick Chilling",
    level: "Intermediate",
    description: `Rapidly chilling cocktails using ice, salt, or frozen tools.\n
Steps:\n
1. Add ice and salt to shaker or container.\n
2. Shake or stir briefly.`,
    tools: ["Ice", "Salt", "Shaker or container", "Glassware"],
    tips: ["Efficient for high-volume bars.", "Chill in small batches for best results.", "Use clean ice for clarity."]
  },
  {
    id: 38,
    name: "Citrus Peeling",
    level: "Beginner",
    description: `Using citrus peel for aroma and flavor.\n
Steps:\n
1. Use zester or peeler to create thin strips.\n
2. Twist over drink to release oils.`,
    tools: ["Zester or peeler", "Citrus fruit", "Glassware"],
    tips: ["Adds visual flair and aromatic punch.", "Use thin strips for best effect.", "Twist gently to release oils."]
  },
    {
    id: 39,
    name: "Rim Coating",
    level: "Beginner",
    description: `Coating glass rims with sugar, salt, or spices.\n
Steps:\n
1. Moisten rim with citrus or syrup.\n
2. Dip into coating material evenly.\n
3. Shake off excess for a clean edge.`,
    tools: ["Glassware", "Small plate or dish", "Sugar, salt, or spices", "Citrus wedge or syrup for sticking"],
    tips: ["Use a plate wider than the glass rim.", "Chill the glass after coating for better adherence.", "Experiment with flavored salts or sugars for unique twists."]
  },
  {
    id: 40,
    name: "Infused Ice Cubes",
    level: "Intermediate",
    description: `Freezing herbs, fruits, or spices inside ice cubes.\n
Steps:\n
1. Place herbs, fruits, or spices in ice mold.\n
2. Fill with filtered water or juice.\n
3. Freeze slowly for clarity.\n
4. Add to cocktail for gradual flavor infusion.`,
    tools: ["Ice molds", "Filtered water or juice", "Fresh herbs, fruits, or spices", "Freezer"],
    tips: ["Freeze slowly to get crystal-clear ice.", "Use strong flavors sparingly — they’ll intensify as they melt.", "Perfect for presentation and subtle flavor release."]
  }
];

