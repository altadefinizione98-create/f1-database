// Database semplificato (da espandere con gli anni mancanti)
const database = {
    // --- STAGIONE 2000 ---
"campione 2000": "Michael Schumacher (Ferrari)",
"vincitore Australia 2000": "Michael Schumacher (Ferrari)", "pole Australia 2000": "Mika Hakkinen (McLaren)",
"vincitore Brasile 2000": "Michael Schumacher (Ferrari)", "pole Brasile 2000": "Mika Hakkinen (McLaren)",
"vincitore San Marino 2000": "Michael Schumacher (Ferrari)", "pole San Marino 2000": "Mika Hakkinen (McLaren)",
"vincitore Gran Bretagna 2000": "David Coulthard (McLaren)", "pole Gran Bretagna 2000": "Rubens Barrichello (Ferrari)",
"vincitore Spagna 2000": "Mika Hakkinen (McLaren)", "pole Spagna 2000": "Michael Schumacher (Ferrari)",
"vincitore Europa 2000": "Michael Schumacher (Ferrari)", "pole Europa 2000": "David Coulthard (McLaren)",
"vincitore Monaco 2000": "David Coulthard (McLaren)", "pole Monaco 2000": "Michael Schumacher (Ferrari)",
"vincitore Canada 2000": "Michael Schumacher (Ferrari)", "pole Canada 2000": "Michael Schumacher (Ferrari)",
"vincitore Francia 2000": "David Coulthard (McLaren)", "pole Francia 2000": "Michael Schumacher (Ferrari)",
"vincitore Austria 2000": "Mika Hakkinen (McLaren)", "pole Austria 2000": "Mika Hakkinen (McLaren)",
"vincitore Germania 2000": "Rubens Barrichello (Ferrari)", "pole Germania 2000": "David Coulthard (McLaren)",
"vincitore Ungheria 2000": "Mika Hakkinen (McLaren)", "pole Ungheria 2000": "Michael Schumacher (Ferrari)",
"vincitore Belgio 2000": "Mika Hakkinen (McLaren)", "pole Belgio 2000": "Mika Hakkinen (McLaren)",
"vincitore Italia 2000": "Michael Schumacher (Ferrari)", "pole Italia 2000": "Michael Schumacher (Ferrari)",
"vincitore Stati Uniti 2000": "Michael Schumacher (Ferrari)", "pole Stati Uniti 2000": "Michael Schumacher (Ferrari)",
"vincitore Giappone 2000": "Michael Schumacher (Ferrari)", "pole Giappone 2000": "Michael Schumacher (Ferrari)",
"vincitore Malesia 2000": "Michael Schumacher (Ferrari)", "pole Malesia 2000": "Michael Schumacher (Ferrari)",

// --- STAGIONE 2001 ---
"campione 2001": "Michael Schumacher (Ferrari)",
"vincitore Australia 2001": "Michael Schumacher (Ferrari)", "pole Australia 2001": "Michael Schumacher (Ferrari)",
"vincitore Malesia 2001": "Michael Schumacher (Ferrari)", "pole Malesia 2001": "Michael Schumacher (Ferrari)",
"vincitore Brasile 2001": "David Coulthard (McLaren)", "pole Brasile 2001": "Michael Schumacher (Ferrari)",
"vincitore San Marino 2001": "Ralf Schumacher (Williams)", "pole San Marino 2001": "David Coulthard (McLaren)",
"vincitore Spagna 2001": "Michael Schumacher (Ferrari)", "pole Spagna 2001": "Michael Schumacher (Ferrari)",
"vincitore Austria 2001": "David Coulthard (McLaren)", "pole Austria 2001": "Michael Schumacher (Ferrari)",
"vincitore Monaco 2001": "Michael Schumacher (Ferrari)", "pole Monaco 2001": "David Coulthard (McLaren)",
"vincitore Canada 2001": "Ralf Schumacher (Williams)", "pole Canada 2001": "Michael Schumacher (Ferrari)",
"vincitore Europa 2001": "Michael Schumacher (Ferrari)", "pole Europa 2001": "Michael Schumacher (Ferrari)",
"vincitore Francia 2001": "Michael Schumacher (Ferrari)", "pole Francia 2001": "Ralf Schumacher (Williams)",
"vincitore Gran Bretagna 2001": "Mika Hakkinen (McLaren)", "pole Gran Bretagna 2001": "Michael Schumacher (Ferrari)",
"vincitore Germania 2001": "Ralf Schumacher (Williams)", "pole Germania 2001": "Juan Pablo Montoya (Williams)",
"vincitore Ungheria 2001": "Michael Schumacher (Ferrari)", "pole Ungheria 2001": "Michael Schumacher (Ferrari)",
"vincitore Belgio 2001": "Michael Schumacher (Ferrari)", "pole Belgio 2001": "Juan Pablo Montoya (Williams)",
"vincitore Italia 2001": "Juan Pablo Montoya (Williams)", "pole Italia 2001": "Juan Pablo Montoya (Williams)",
"vincitore Stati Uniti 2001": "Mika Hakkinen (McLaren)", "pole Stati Uniti 2001": "Michael Schumacher (Ferrari)",
"vincitore Giappone 2001": "Michael Schumacher (Ferrari)", "pole Giappone 2001": "Michael Schumacher (Ferrari)",

// --- STAGIONE 2002 ---
"campione 2002": "Michael Schumacher (Ferrari)",
"vincitore Australia 2002": "Michael Schumacher (Ferrari)", "pole Australia 2002": "Rubens Barrichello (Ferrari)",
"vincitore Malesia 2002": "Ralf Schumacher (Williams)", "pole Malesia 2002": "Michael Schumacher (Ferrari)",
"vincitore Brasile 2002": "Michael Schumacher (Ferrari)", "pole Brasile 2002": "Juan Pablo Montoya (Williams)",
"vincitore San Marino 2002": "Michael Schumacher (Ferrari)", "pole San Marino 2002": "Michael Schumacher (Ferrari)",
"vincitore Spagna 2002": "Michael Schumacher (Ferrari)", "pole Spagna 2002": "Michael Schumacher (Ferrari)",
"vincitore Austria 2002": "Michael Schumacher (Ferrari)", "pole Austria 2002": "Rubens Barrichello (Ferrari)",
"vincitore Monaco 2002": "David Coulthard (McLaren)", "pole Monaco 2002": "Juan Pablo Montoya (Williams)",
"vincitore Canada 2002": "Michael Schumacher (Ferrari)", "pole Canada 2002": "Juan Pablo Montoya (Williams)",
"vincitore Europa 2002": "Rubens Barrichello (Ferrari)", "pole Europa 2002": "Juan Pablo Montoya (Williams)",
"vincitore Gran Bretagna 2002": "Michael Schumacher (Ferrari)", "pole Gran Bretagna 2002": "Juan Pablo Montoya (Williams)",
"vincitore Francia 2002": "Michael Schumacher (Ferrari)", "pole Francia 2002": "Juan Pablo Montoya (Williams)",
"vincitore Germania 2002": "Michael Schumacher (Ferrari)", "pole Germania 2002": "Michael Schumacher (Ferrari)",
"vincitore Ungheria 2002": "Rubens Barrichello (Ferrari)", "pole Ungheria 2002": "Rubens Barrichello (Ferrari)",
"vincitore Belgio 2002": "Michael Schumacher (Ferrari)", "pole Belgio 2002": "Michael Schumacher (Ferrari)",
"vincitore Italia 2002": "Rubens Barrichello (Ferrari)", "pole Italia 2002": "Juan Pablo Montoya (Williams)",
"vincitore Stati Uniti 2002": "Rubens Barrichello (Ferrari)", "pole Stati Uniti 2002": "Michael Schumacher (Ferrari)",
"vincitore Giappone 2002": "Michael Schumacher (Ferrari)", "pole Giappone 2002": "Michael Schumacher (Ferrari)",

// --- STAGIONE 2003 ---
"campione 2003": "Michael Schumacher (Ferrari)",
"vincitore Australia 2003": "David Coulthard (McLaren)", "pole Australia 2003": "Michael Schumacher (Ferrari)",
"vincitore Malesia 2003": "Kimi Raikkonen (McLaren)", "pole Malesia 2003": "Fernando Alonso (Renault)",
"vincitore Brasile 2003": "Giancarlo Fisichella (Jordan)", "pole Brasile 2003": "Rubens Barrichello (Ferrari)",
"vincitore San Marino 2003": "Michael Schumacher (Ferrari)", "pole San Marino 2003": "Michael Schumacher (Ferrari)",
"vincitore Spagna 2003": "Michael Schumacher (Ferrari)", "pole Spagna 2003": "Michael Schumacher (Ferrari)",
"vincitore Austria 2003": "Michael Schumacher (Ferrari)", "pole Austria 2003": "Michael Schumacher (Ferrari)",
"vincitore Monaco 2003": "Juan Pablo Montoya (Williams)", "pole Monaco 2003": "Ralf Schumacher (Williams)",
"vincitore Canada 2003": "Michael Schumacher (Ferrari)", "pole Canada 2003": "Ralf Schumacher (Williams)",
"vincitore Europa 2003": "Ralf Schumacher (Williams)", "pole Europa 2003": "Kimi Raikkonen (McLaren)",
"vincitore Francia 2003": "Ralf Schumacher (Williams)", "pole Francia 2003": "Ralf Schumacher (Williams)",
"vincitore Gran Bretagna 2003": "Rubens Barrichello (Ferrari)", "pole Gran Bretagna 2003": "Rubens Barrichello (Ferrari)",
"vincitore Germania 2003": "Juan Pablo Montoya (Williams)", "pole Germania 2003": "Juan Pablo Montoya (Williams)",
"vincitore Ungheria 2003": "Fernando Alonso (Renault)", "pole Ungheria 2003": "Fernando Alonso (Renault)",
"vincitore Italia 2003": "Michael Schumacher (Ferrari)", "pole Italia 2003": "Michael Schumacher (Ferrari)",
"vincitore Stati Uniti 2003": "Michael Schumacher (Ferrari)", "pole Stati Uniti 2003": "Kimi Raikkonen (McLaren)",
"vincitore Giappone 2003": "Rubens Barrichello (Ferrari)", "pole Giappone 2003": "Rubens Barrichello (Ferrari)",

// --- STAGIONE 2004 ---
"campione 2004": "Michael Schumacher (Ferrari)",
"vincitore Australia 2004": "Michael Schumacher (Ferrari)", "pole Australia 2004": "Michael Schumacher (Ferrari)",
"vincitore Malesia 2004": "Michael Schumacher (Ferrari)", "pole Malesia 2004": "Michael Schumacher (Ferrari)",
"vincitore Bahrein 2004": "Michael Schumacher (Ferrari)", "pole Bahrein 2004": "Michael Schumacher (Ferrari)",
"vincitore San Marino 2004": "Michael Schumacher (Ferrari)", "pole San Marino 2004": "Jenson Button (BAR)",
"vincitore Spagna 2004": "Michael Schumacher (Ferrari)", "pole Spagna 2004": "Michael Schumacher (Ferrari)",
"vincitore Monaco 2004": "Jarno Trulli (Renault)", "pole Monaco 2004": "Jarno Trulli (Renault)",
"vincitore Europa 2004": "Michael Schumacher (Ferrari)", "pole Europa 2004": "Michael Schumacher (Ferrari)",
"vincitore Canada 2004": "Michael Schumacher (Ferrari)", "pole Canada 2004": "Ralf Schumacher (Williams)",
"vincitore Stati Uniti 2004": "Michael Schumacher (Ferrari)", "pole Stati Uniti 2004": "Rubens Barrichello (Ferrari)",
"vincitore Francia 2004": "Michael Schumacher (Ferrari)", "pole Francia 2004": "Fernando Alonso (Renault)",
"vincitore Gran Bretagna 2004": "Michael Schumacher (Ferrari)", "pole Gran Bretagna 2004": "Kimi Raikkonen (McLaren)",
"vincitore Germania 2004": "Michael Schumacher (Ferrari)", "pole Germania 2004": "Michael Schumacher (Ferrari)",
"vincitore Ungheria 2004": "Michael Schumacher (Ferrari)", "pole Ungheria 2004": "Michael Schumacher (Ferrari)",
"vincitore Belgio 2004": "Kimi Raikkonen (McLaren)", "pole Belgio 2004": "Jarno Trulli (Renault)",
"vincitore Italia 2004": "Rubens Barrichello (Ferrari)", "pole Italia 2004": "Rubens Barrichello (Ferrari)",
"vincitore Cina 2004": "Rubens Barrichello (Ferrari)", "pole Cina 2004": "Rubens Barrichello (Ferrari)",
"vincitore Giappone 2004": "Michael Schumacher (Ferrari)", "pole Giappone 2004": "Michael Schumacher (Ferrari)",
"vincitore Brasile 2004": "Juan Pablo Montoya (Williams)", "pole Brasile 2004": "Rubens Barrichello (Ferrari)",

// --- STAGIONE 2005 ---
"campione 2005": "Fernando Alonso (Renault)",
"vincitore Australia 2005": "Giancarlo Fisichella (Renault)", "pole Australia 2005": "Giancarlo Fisichella (Renault)",
"vincitore Malesia 2005": "Fernando Alonso (Renault)", "pole Malesia 2005": "Fernando Alonso (Renault)",
"vincitore Bahrein 2005": "Fernando Alonso (Renault)", "pole Bahrein 2005": "Fernando Alonso (Renault)",
"vincitore San Marino 2005": "Fernando Alonso (Renault)", "pole San Marino 2005": "Kimi Raikkonen (McLaren)",
"vincitore Spagna 2005": "Kimi Raikkonen (McLaren)", "pole Spagna 2005": "Kimi Raikkonen (McLaren)",
"vincitore Monaco 2005": "Kimi Raikkonen (McLaren)", "pole Monaco 2005": "Kimi Raikkonen (McLaren)",
"vincitore Europa 2005": "Fernando Alonso (Renault)", "pole Europa 2005": "Nick Heidfeld (Williams)",
"vincitore Canada 2005": "Kimi Raikkonen (McLaren)", "pole Canada 2005": "Jenson Button (BAR)",
"vincitore Stati Uniti 2005": "Michael Schumacher (Ferrari)", "pole Stati Uniti 2005": "Jarno Trulli (Toyota)",
"vincitore Francia 2005": "Fernando Alonso (Renault)", "pole Francia 2005": "Fernando Alonso (Renault)",
"vincitore Gran Bretagna 2005": "Juan Pablo Montoya (McLaren)", "pole Gran Bretagna 2005": "Fernando Alonso (Renault)",
"vincitore Germania 2005": "Fernando Alonso (Renault)", "pole Germania 2005": "Kimi Raikkonen (McLaren)",
"vincitore Ungheria 2005": "Kimi Raikkonen (McLaren)", "pole Ungheria 2005": "Michael Schumacher (Ferrari)",
"vincitore Turchia 2005": "Kimi Raikkonen (McLaren)", "pole Turchia 2005": "Kimi Raikkonen (McLaren)",
"vincitore Italia 2005": "Juan Pablo Montoya (McLaren)", "pole Italia 2005": "Juan Pablo Montoya (McLaren)",
"vincitore Belgio 2005": "Kimi Raikkonen (McLaren)", "pole Belgio 2005": "Juan Pablo Montoya (McLaren)",
"vincitore Brasile 2005": "Juan Pablo Montoya (McLaren)", "pole Brasile 2005": "Fernando Alonso (Renault)",
"vincitore Giappone 2005": "Kimi Raikkonen (McLaren)", "pole Giappone 2005": "Ralf Schumacher (Toyota)",
"vincitore Cina 2005": "Fernando Alonso (Renault)", "pole Cina 2005": "Fernando Alonso (Renault)",

// --- STAGIONE 2006 ---
"campione 2006": "Fernando Alonso (Renault)",
"vincitore Bahrein 2006": "Fernando Alonso (Renault)", "pole Bahrein 2006": "Michael Schumacher (Ferrari)",
"vincitore Malesia 2006": "Giancarlo Fisichella (Renault)", "pole Malesia 2006": "Giancarlo Fisichella (Renault)",
"vincitore Australia 2006": "Fernando Alonso (Renault)", "pole Australia 2006": "Jenson Button (Honda)",
"vincitore San Marino 2006": "Michael Schumacher (Ferrari)", "pole San Marino 2006": "Michael Schumacher (Ferrari)",
"vincitore Europa 2006": "Michael Schumacher (Ferrari)", "pole Europa 2006": "Fernando Alonso (Renault)",
"vincitore Spagna 2006": "Fernando Alonso (Renault)", "pole Spagna 2006": "Fernando Alonso (Renault)",
"vincitore Monaco 2006": "Fernando Alonso (Renault)", "pole Monaco 2006": "Fernando Alonso (Renault)",
"vincitore Gran Bretagna 2006": "Fernando Alonso (Renault)", "pole Gran Bretagna 2006": "Fernando Alonso (Renault)",
"vincitore Canada 2006": "Fernando Alonso (Renault)", "pole Canada 2006": "Fernando Alonso (Renault)",
"vincitore Stati Uniti 2006": "Michael Schumacher (Ferrari)", "pole Stati Uniti 2006": "Michael Schumacher (Ferrari)",
"vincitore Francia 2006": "Michael Schumacher (Ferrari)", "pole Francia 2006": "Michael Schumacher (Ferrari)",
"vincitore Germania 2006": "Michael Schumacher (Ferrari)", "pole Germania 2006": "Kimi Raikkonen (McLaren)",
"vincitore Ungheria 2006": "Jenson Button (Honda)", "pole Ungheria 2006": "Kimi Raikkonen (McLaren)",
"vincitore Turchia 2006": "Felipe Massa (Ferrari)", "pole Turchia 2006": "Felipe Massa (Ferrari)",
"vincitore Italia 2006": "Michael Schumacher (Ferrari)", "pole Italia 2006": "Kimi Raikkonen (McLaren)",
"vincitore Cina 2006": "Michael Schumacher (Ferrari)", "pole Cina 2006": "Fernando Alonso (Renault)",
"vincitore Giappone 2006": "Fernando Alonso (Renault)", "pole Giappone 2006": "Felipe Massa (Ferrari)",
"vincitore Brasile 2006": "Felipe Massa (Ferrari)", "pole Brasile 2006": "Felipe Massa (Ferrari)",

// --- STAGIONE 2007 ---
"campione 2007": "Kimi Raikkonen (Ferrari)",
"vincitore Australia 2007": "Kimi Raikkonen (Ferrari)", "pole Australia 2007": "Kimi Raikkonen (Ferrari)",
"vincitore Malesia 2007": "Fernando Alonso (McLaren)", "pole Malesia 2007": "Felipe Massa (Ferrari)",
"vincitore Bahrein 2007": "Felipe Massa (Ferrari)", "pole Bahrein 2007": "Felipe Massa (Ferrari)",
"vincitore Spagna 2007": "Felipe Massa (Ferrari)", "pole Spagna 2007": "Felipe Massa (Ferrari)",
"vincitore Monaco 2007": "Fernando Alonso (McLaren)", "pole Monaco 2007": "Fernando Alonso (McLaren)",
"vincitore Canada 2007": "Lewis Hamilton (McLaren)", "pole Canada 2007": "Lewis Hamilton (McLaren)",
"vincitore Stati Uniti 2007": "Lewis Hamilton (McLaren)", "pole Stati Uniti 2007": "Lewis Hamilton (McLaren)",
"vincitore Francia 2007": "Kimi Raikkonen (Ferrari)", "pole Francia 2007": "Felipe Massa (Ferrari)",
"vincitore Gran Bretagna 2007": "Kimi Raikkonen (Ferrari)", "pole Gran Bretagna 2007": "Lewis Hamilton (McLaren)",
"vincitore Europa 2007": "Fernando Alonso (McLaren)", "pole Europa 2007": "Kimi Raikkonen (Ferrari)",
"vincitore Ungheria 2007": "Lewis Hamilton (McLaren)", "pole Ungheria 2007": "Lewis Hamilton (McLaren)",
"vincitore Turchia 2007": "Felipe Massa (Ferrari)", "pole Turchia 2007": "Felipe Massa (Ferrari)",
"vincitore Italia 2007": "Fernando Alonso (McLaren)", "pole Italia 2007": "Fernando Alonso (McLaren)",
"vincitore Belgio 2007": "Kimi Raikkonen (Ferrari)", "pole Belgio 2007": "Kimi Raikkonen (Ferrari)",
"vincitore Giappone 2007": "Lewis Hamilton (McLaren)", "pole Giappone 2007": "Lewis Hamilton (McLaren)",
"vincitore Cina 2007": "Kimi Raikkonen (Ferrari)", "pole Cina 2007": "Lewis Hamilton (McLaren)",
"vincitore Brasile 2007": "Kimi Raikkonen (Ferrari)", "pole Brasile 2007": "Felipe Massa (Ferrari)",

// --- STAGIONE 2008 ---
"campione 2008": "Lewis Hamilton (McLaren)",
"vincitore Australia 2008": "Lewis Hamilton (McLaren)", "pole Australia 2008": "Lewis Hamilton (McLaren)",
"vincitore Malesia 2008": "Kimi Raikkonen (Ferrari)", "pole Malesia 2008": "Felipe Massa (Ferrari)",
"vincitore Bahrein 2008": "Felipe Massa (Ferrari)", "pole Bahrein 2008": "Robert Kubica (BMW Sauber)",
"vincitore Spagna 2008": "Kimi Raikkonen (Ferrari)", "pole Spagna 2008": "Kimi Raikkonen (Ferrari)",
"vincitore Turchia 2008": "Felipe Massa (Ferrari)", "pole Turchia 2008": "Felipe Massa (Ferrari)",
"vincitore Monaco 2008": "Lewis Hamilton (McLaren)", "pole Monaco 2008": "Felipe Massa (Ferrari)",
"vincitore Canada 2008": "Robert Kubica (BMW Sauber)", "pole Canada 2008": "Lewis Hamilton (McLaren)",
"vincitore Francia 2008": "Felipe Massa (Ferrari)", "pole Francia 2008": "Kimi Raikkonen (Ferrari)",
"vincitore Gran Bretagna 2008": "Lewis Hamilton (McLaren)", "pole Gran Bretagna 2008": "Heikki Kovalainen (McLaren)",
"vincitore Germania 2008": "Lewis Hamilton (McLaren)", "pole Germania 2008": "Lewis Hamilton (McLaren)",
"vincitore Ungheria 2008": "Heikki Kovalainen (McLaren)", "pole Ungheria 2008": "Lewis Hamilton (McLaren)",
"vincitore Europa 2008": "Felipe Massa (Ferrari)", "pole Europa 2008": "Felipe Massa (Ferrari)",
"vincitore Belgio 2008": "Felipe Massa (Ferrari)", "pole Belgio 2008": "Lewis Hamilton (McLaren)",
"vincitore Italia 2008": "Sebastian Vettel (Toro Rosso)", "pole Italia 2008": "Sebastian Vettel (Toro Rosso)",
"vincitore Singapore 2008": "Fernando Alonso (Renault)", "pole Singapore 2008": "Felipe Massa (Ferrari)",
"vincitore Giappone 2008": "Fernando Alonso (Renault)", "pole Giappone 2008": "Lewis Hamilton (McLaren)",
"vincitore Cina 2008": "Lewis Hamilton (McLaren)", "pole Cina 2008": "Lewis Hamilton (McLaren)",
"vincitore Brasile 2008": "Felipe Massa (Ferrari)", "pole Brasile 2008": "Felipe Massa (Ferrari)",

// --- STAGIONE 2009 ---
"campione 2009": "Jenson Button (Brawn GP)",
"vincitore Australia 2009": "Jenson Button (Brawn GP)", "pole Australia 2009": "Jenson Button (Brawn GP)",
"vincitore Malesia 2009": "Jenson Button (Brawn GP)", "pole Malesia 2009": "Jenson Button (Brawn GP)",
"vincitore Cina 2009": "Sebastian Vettel (Red Bull)", "pole Cina 2009": "Sebastian Vettel (Red Bull)",
"vincitore Bahrein 2009": "Jenson Button (Brawn GP)", "pole Bahrein 2009": "Jarno Trulli (Toyota)",
"vincitore Spagna 2009": "Jenson Button (Brawn GP)", "pole Spagna 2009": "Jenson Button (Brawn GP)",
"vincitore Monaco 2009": "Jenson Button (Brawn GP)", "pole Monaco 2009": "Jenson Button (Brawn GP)",
"vincitore Turchia 2009": "Jenson Button (Brawn GP)", "pole Turchia 2009": "Sebastian Vettel (Red Bull)",
"vincitore Gran Bretagna 2009": "Sebastian Vettel (Red Bull)", "pole Gran Bretagna 2009": "Sebastian Vettel (Red Bull)",
"vincitore Germania 2009": "Mark Webber (Red Bull)", "pole Germania 2009": "Mark Webber (Red Bull)",
"vincitore Ungheria 2009": "Lewis Hamilton (McLaren)", "pole Ungheria 2009": "Fernando Alonso (Renault)",
"vincitore Europa 2009": "Rubens Barrichello (Brawn GP)", "pole Europa 2009": "Lewis Hamilton (McLaren)",
"vincitore Belgio 2009": "Kimi Raikkonen (Ferrari)", "pole Belgio 2009": "Giancarlo Fisichella (Force India)",
"vincitore Italia 2009": "Rubens Barrichello (Brawn GP)", "pole Italia 2009": "Lewis Hamilton (McLaren)",
"vincitore Singapore 2009": "Lewis Hamilton (McLaren)", "pole Singapore 2009": "Lewis Hamilton (McLaren)",
"vincitore Giappone 2009": "Sebastian Vettel (Red Bull)", "pole Giappone 2009": "Sebastian Vettel (Red Bull)",
"vincitore Brasile 2009": "Mark Webber (Red Bull)", "pole Brasile 2009": "Rubens Barrichello (Brawn GP)",
"vincitore Abu Dhabi 2009": "Sebastian Vettel (Red Bull)", "pole Abu Dhabi 2009": "Lewis Hamilton (McLaren)",

// --- STAGIONE 2010 ---
"campione 2010": "Sebastian Vettel (Red Bull)",
"vincitore Bahrein 2010": "Fernando Alonso (Ferrari)", "pole Bahrein 2010": "Sebastian Vettel (Red Bull)",
"vincitore Australia 2010": "Jenson Button (McLaren)", "pole Australia 2010": "Sebastian Vettel (Red Bull)",
"vincitore Malesia 2010": "Sebastian Vettel (Red Bull)", "pole Malesia 2010": "Mark Webber (Red Bull)",
"vincitore Cina 2010": "Jenson Button (McLaren)", "pole Cina 2010": "Sebastian Vettel (Red Bull)",
"vincitore Spagna 2010": "Mark Webber (Red Bull)", "pole Spagna 2010": "Mark Webber (Red Bull)",
"vincitore Monaco 2010": "Mark Webber (Red Bull)", "pole Monaco 2010": "Mark Webber (Red Bull)",
"vincitore Turchia 2010": "Lewis Hamilton (McLaren)", "pole Turchia 2010": "Mark Webber (Red Bull)",
"vincitore Canada 2010": "Lewis Hamilton (McLaren)", "pole Canada 2010": "Lewis Hamilton (McLaren)",
"vincitore Europa 2010": "Sebastian Vettel (Red Bull)", "pole Europa 2010": "Sebastian Vettel (Red Bull)",
"vincitore Gran Bretagna 2010": "Mark Webber (Red Bull)", "pole Gran Bretagna 2010": "Sebastian Vettel (Red Bull)",
"vincitore Germania 2010": "Fernando Alonso (Ferrari)", "pole Germania 2010": "Sebastian Vettel (Red Bull)",
"vincitore Ungheria 2010": "Mark Webber (Red Bull)", "pole Ungheria 2010": "Sebastian Vettel (Red Bull)",
"vincitore Belgio 2010": "Lewis Hamilton (McLaren)", "pole Belgio 2010": "Mark Webber (Red Bull)",
"vincitore Italia 2010": "Fernando Alonso (Ferrari)", "pole Italia 2010": "Fernando Alonso (Ferrari)",
"vincitore Singapore 2010": "Fernando Alonso (Ferrari)", "pole Singapore 2010": "Fernando Alonso (Ferrari)",
"vincitore Giappone 2010": "Sebastian Vettel (Red Bull)", "pole Giappone 2010": "Sebastian Vettel (Red Bull)",
"vincitore Corea 2010": "Fernando Alonso (Ferrari)", "pole Corea 2010": "Sebastian Vettel (Red Bull)",
"vincitore Brasile 2010": "Sebastian Vettel (Red Bull)", "pole Brasile 2010": "Nico Hulkenberg (Williams)",
"vincitore Abu Dhabi 2010": "Sebastian Vettel (Red Bull)", "pole Abu Dhabi 2010": "Sebastian Vettel (Red Bull)",

// --- STAGIONE 2011 ---
"campione 2011": "Sebastian Vettel (Red Bull)",
"vincitore Australia 2011": "Sebastian Vettel (Red Bull)", "pole Australia 2011": "Sebastian Vettel (Red Bull)",
"vincitore Malesia 2011": "Sebastian Vettel (Red Bull)", "pole Malesia 2011": "Sebastian Vettel (Red Bull)",
"vincitore Cina 2011": "Lewis Hamilton (McLaren)", "pole Cina 2011": "Sebastian Vettel (Red Bull)",
"vincitore Turchia 2011": "Sebastian Vettel (Red Bull)", "pole Turchia 2011": "Sebastian Vettel (Red Bull)",
"vincitore Spagna 2011": "Sebastian Vettel (Red Bull)", "pole Spagna 2011": "Mark Webber (Red Bull)",
"vincitore Monaco 2011": "Sebastian Vettel (Red Bull)", "pole Monaco 2011": "Sebastian Vettel (Red Bull)",
"vincitore Canada 2011": "Jenson Button (McLaren)", "pole Canada 2011": "Sebastian Vettel (Red Bull)",
"vincitore Europa 2011": "Sebastian Vettel (Red Bull)", "pole Europa 2011": "Sebastian Vettel (Red Bull)",
"vincitore Gran Bretagna 2011": "Fernando Alonso (Ferrari)", "pole Gran Bretagna 2011": "Mark Webber (Red Bull)",
"vincitore Germania 2011": "Lewis Hamilton (McLaren)", "pole Germania 2011": "Mark Webber (Red Bull)",
"vincitore Ungheria 2011": "Jenson Button (McLaren)", "pole Ungheria 2011": "Sebastian Vettel (Red Bull)",
"vincitore Belgio 2011": "Sebastian Vettel (Red Bull)", "pole Belgio 2011": "Sebastian Vettel (Red Bull)",
"vincitore Italia 2011": "Sebastian Vettel (Red Bull)", "pole Italia 2011": "Sebastian Vettel (Red Bull)",
"vincitore Singapore 2011": "Sebastian Vettel (Red Bull)", "pole Singapore 2011": "Sebastian Vettel (Red Bull)",
"vincitore Giappone 2011": "Jenson Button (McLaren)", "pole Giappone 2011": "Sebastian Vettel (Red Bull)",
"vincitore Corea 2011": "Sebastian Vettel (Red Bull)", "pole Corea 2011": "Lewis Hamilton (McLaren)",
"vincitore India 2011": "Sebastian Vettel (Red Bull)", "pole India 2011": "Sebastian Vettel (Red Bull)",
"vincitore Abu Dhabi 2011": "Lewis Hamilton (McLaren)", "pole Abu Dhabi 2011": "Sebastian Vettel (Red Bull)",
"vincitore Brasile 2011": "Mark Webber (Red Bull)", "pole Brasile 2011": "Sebastian Vettel (Red Bull)",

// --- STAGIONE 2012 ---
"campione 2012": "Sebastian Vettel (Red Bull)",
"vincitore Australia 2012": "Jenson Button (McLaren)", "pole Australia 2012": "Lewis Hamilton (McLaren)",
"vincitore Malesia 2012": "Fernando Alonso (Ferrari)", "pole Malesia 2012": "Lewis Hamilton (McLaren)",
"vincitore Cina 2012": "Nico Rosberg (Mercedes)", "pole Cina 2012": "Nico Rosberg (Mercedes)",
"vincitore Bahrein 2012": "Sebastian Vettel (Red Bull)", "pole Bahrein 2012": "Sebastian Vettel (Red Bull)",
"vincitore Spagna 2012": "Pastor Maldonado (Williams)", "pole Spagna 2012": "Pastor Maldonado (Williams)",
"vincitore Monaco 2012": "Mark Webber (Red Bull)", "pole Monaco 2012": "Mark Webber (Red Bull)",
"vincitore Canada 2012": "Lewis Hamilton (McLaren)", "pole Canada 2012": "Sebastian Vettel (Red Bull)",
"vincitore Europa 2012": "Fernando Alonso (Ferrari)", "pole Europa 2012": "Sebastian Vettel (Red Bull)",
"vincitore Gran Bretagna 2012": "Mark Webber (Red Bull)", "pole Gran Bretagna 2012": "Fernando Alonso (Ferrari)",
"vincitore Germania 2012": "Fernando Alonso (Ferrari)", "pole Germania 2012": "Fernando Alonso (Ferrari)",
"vincitore Ungheria 2012": "Lewis Hamilton (McLaren)", "pole Ungheria 2012": "Lewis Hamilton (McLaren)",
"vincitore Belgio 2012": "Jenson Button (McLaren)", "pole Belgio 2012": "Jenson Button (McLaren)",
"vincitore Italia 2012": "Lewis Hamilton (McLaren)", "pole Italia 2012": "Lewis Hamilton (McLaren)",
"vincitore Singapore 2012": "Sebastian Vettel (Red Bull)", "pole Singapore 2012": "Lewis Hamilton (McLaren)",
"vincitore Giappone 2012": "Sebastian Vettel (Red Bull)", "pole Giappone 2012": "Sebastian Vettel (Red Bull)",
"vincitore Corea 2012": "Sebastian Vettel (Red Bull)", "pole Corea 2012": "Mark Webber (Red Bull)",
"vincitore India 2012": "Sebastian Vettel (Red Bull)", "pole India 2012": "Sebastian Vettel (Red Bull)",
"vincitore Abu Dhabi 2012": "Kimi Raikkonen (Lotus)", "pole Abu Dhabi 2012": "Lewis Hamilton (McLaren)",
"vincitore Stati Uniti 2012": "Lewis Hamilton (McLaren)", "pole Stati Uniti 2012": "Sebastian Vettel (Red Bull)",
"vincitore Brasile 2012": "Jenson Button (McLaren)", "pole Brasile 2012": "Lewis Hamilton (McLaren)",

// --- STAGIONE 2013 ---
"campione 2013": "Sebastian Vettel (Red Bull)",
"vincitore Australia 2013": "Kimi Raikkonen (Lotus)", "pole Australia 2013": "Sebastian Vettel (Red Bull)",
"vincitore Malesia 2013": "Sebastian Vettel (Red Bull)", "pole Malesia 2013": "Sebastian Vettel (Red Bull)",
"vincitore Cina 2013": "Fernando Alonso (Ferrari)", "pole Cina 2013": "Lewis Hamilton (Mercedes)",
"vincitore Bahrein 2013": "Sebastian Vettel (Red Bull)", "pole Bahrein 2013": "Nico Rosberg (Mercedes)",
"vincitore Spagna 2013": "Fernando Alonso (Ferrari)", "pole Spagna 2013": "Nico Rosberg (Mercedes)",
"vincitore Monaco 2013": "Nico Rosberg (Mercedes)", "pole Monaco 2013": "Nico Rosberg (Mercedes)",
"vincitore Canada 2013": "Sebastian Vettel (Red Bull)", "pole Canada 2013": "Sebastian Vettel (Red Bull)",
"vincitore Gran Bretagna 2013": "Nico Rosberg (Mercedes)", "pole Gran Bretagna 2013": "Lewis Hamilton (Mercedes)",
"vincitore Germania 2013": "Sebastian Vettel (Red Bull)", "pole Germania 2013": "Lewis Hamilton (Mercedes)",
"vincitore Ungheria 2013": "Lewis Hamilton (Mercedes)", "pole Ungheria 2013": "Lewis Hamilton (Mercedes)",
"vincitore Belgio 2013": "Sebastian Vettel (Red Bull)", "pole Belgio 2013": "Lewis Hamilton (Mercedes)",
"vincitore Italia 2013": "Sebastian Vettel (Red Bull)", "pole Italia 2013": "Sebastian Vettel (Red Bull)",
"vincitore Singapore 2013": "Sebastian Vettel (Red Bull)", "pole Singapore 2013": "Sebastian Vettel (Red Bull)",
"vincitore Corea 2013": "Sebastian Vettel (Red Bull)", "pole Corea 2013": "Sebastian Vettel (Red Bull)",
"vincitore Giappone 2013": "Sebastian Vettel (Red Bull)", "pole Giappone 2013": "Mark Webber (Red Bull)",
"vincitore India 2013": "Sebastian Vettel (Red Bull)", "pole India 2013": "Sebastian Vettel (Red Bull)",
"vincitore Abu Dhabi 2013": "Sebastian Vettel (Red Bull)", "pole Abu Dhabi 2013": "Mark Webber (Red Bull)",
"vincitore Stati Uniti 2013": "Sebastian Vettel (Red Bull)", "pole Stati Uniti 2013": "Sebastian Vettel (Red Bull)",
"vincitore Brasile 2013": "Sebastian Vettel (Red Bull)", "pole Brasile 2013": "Sebastian Vettel (Red Bull)",

// --- STAGIONE 2014 ---
"campione 2014": "Lewis Hamilton (Mercedes)",
"vincitore Australia 2014": "Nico Rosberg (Mercedes)", "pole Australia 2014": "Lewis Hamilton (Mercedes)",
"vincitore Malesia 2014": "Lewis Hamilton (Mercedes)", "pole Malesia 2014": "Lewis Hamilton (Mercedes)",
"vincitore Bahrein 2014": "Lewis Hamilton (Mercedes)", "pole Bahrein 2014": "Nico Rosberg (Mercedes)",
"vincitore Cina 2014": "Lewis Hamilton (Mercedes)", "pole Cina 2014": "Lewis Hamilton (Mercedes)",
"vincitore Spagna 2014": "Lewis Hamilton (Mercedes)", "pole Spagna 2014": "Lewis Hamilton (Mercedes)",
"vincitore Monaco 2014": "Nico Rosberg (Mercedes)", "pole Monaco 2014": "Nico Rosberg (Mercedes)",
"vincitore Canada 2014": "Daniel Ricciardo (Red Bull)", "pole Canada 2014": "Nico Rosberg (Mercedes)",
"vincitore Austria 2014": "Nico Rosberg (Mercedes)", "pole Austria 2014": "Felipe Massa (Williams)",
"vincitore Gran Bretagna 2014": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2014": "Nico Rosberg (Mercedes)",
"vincitore Germania 2014": "Nico Rosberg (Mercedes)", "pole Germania 2014": "Nico Rosberg (Mercedes)",
"vincitore Ungheria 2014": "Daniel Ricciardo (Red Bull)", "pole Ungheria 2014": "Nico Rosberg (Mercedes)",
"vincitore Belgio 2014": "Daniel Ricciardo (Red Bull)", "pole Belgio 2014": "Nico Rosberg (Mercedes)",
"vincitore Italia 2014": "Lewis Hamilton (Mercedes)", "pole Italia 2014": "Lewis Hamilton (Mercedes)",
"vincitore Singapore 2014": "Lewis Hamilton (Mercedes)", "pole Singapore 2014": "Lewis Hamilton (Mercedes)",
"vincitore Giappone 2014": "Lewis Hamilton (Mercedes)", "pole Giappone 2014": "Nico Rosberg (Mercedes)",
"vincitore Russia 2014": "Lewis Hamilton (Mercedes)", "pole Russia 2014": "Lewis Hamilton (Mercedes)",
"vincitore Stati Uniti 2014": "Lewis Hamilton (Mercedes)", "pole Stati Uniti 2014": "Nico Rosberg (Mercedes)",
"vincitore Brasile 2014": "Nico Rosberg (Mercedes)", "pole Brasile 2014": "Nico Rosberg (Mercedes)",
"vincitore Abu Dhabi 2014": "Lewis Hamilton (Mercedes)", "pole Abu Dhabi 2014": "Nico Rosberg (Mercedes)",

// --- STAGIONE 2015 ---
"campione 2015": "Lewis Hamilton (Mercedes)",
"vincitore Australia 2015": "Lewis Hamilton (Mercedes)", "pole Australia 2015": "Lewis Hamilton (Mercedes)",
"vincitore Malesia 2015": "Sebastian Vettel (Ferrari)", "pole Malesia 2015": "Lewis Hamilton (Mercedes)",
"vincitore Cina 2015": "Lewis Hamilton (Mercedes)", "pole Cina 2015": "Lewis Hamilton (Mercedes)",
"vincitore Bahrein 2015": "Lewis Hamilton (Mercedes)", "pole Bahrein 2015": "Lewis Hamilton (Mercedes)",
"vincitore Spagna 2015": "Nico Rosberg (Mercedes)", "pole Spagna 2015": "Nico Rosberg (Mercedes)",
"vincitore Monaco 2015": "Nico Rosberg (Mercedes)", "pole Monaco 2015": "Lewis Hamilton (Mercedes)",
"vincitore Canada 2015": "Lewis Hamilton (Mercedes)", "pole Canada 2015": "Lewis Hamilton (Mercedes)",
"vincitore Austria 2015": "Nico Rosberg (Mercedes)", "pole Austria 2015": "Lewis Hamilton (Mercedes)",
"vincitore Gran Bretagna 2015": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2015": "Lewis Hamilton (Mercedes)",
"vincitore Ungheria 2015": "Sebastian Vettel (Ferrari)", "pole Ungheria 2015": "Lewis Hamilton (Mercedes)",
"vincitore Belgio 2015": "Lewis Hamilton (Mercedes)", "pole Belgio 2015": "Lewis Hamilton (Mercedes)",
"vincitore Italia 2015": "Lewis Hamilton (Mercedes)", "pole Italia 2015": "Lewis Hamilton (Mercedes)",
"vincitore Singapore 2015": "Sebastian Vettel (Ferrari)", "pole Singapore 2015": "Sebastian Vettel (Ferrari)",
"vincitore Giappone 2015": "Lewis Hamilton (Mercedes)", "pole Giappone 2015": "Nico Rosberg (Mercedes)",
"vincitore Russia 2015": "Lewis Hamilton (Mercedes)", "pole Russia 2015": "Nico Rosberg (Mercedes)",
"vincitore Stati Uniti 2015": "Lewis Hamilton (Mercedes)", "pole Stati Uniti 2015": "Nico Rosberg (Mercedes)",
"vincitore Messico 2015": "Nico Rosberg (Mercedes)", "pole Messico 2015": "Nico Rosberg (Mercedes)",
"vincitore Brasile 2015": "Nico Rosberg (Mercedes)", "pole Brasile 2015": "Nico Rosberg (Mercedes)",
"vincitore Abu Dhabi 2015": "Nico Rosberg (Mercedes)", "pole Abu Dhabi 2015": "Nico Rosberg (Mercedes)",

// --- STAGIONE 2016 ---
"campione 2016": "Nico Rosberg (Mercedes)",
"vincitore Australia 2016": "Nico Rosberg (Mercedes)", "pole Australia 2016": "Lewis Hamilton (Mercedes)",
"vincitore Bahrein 2016": "Nico Rosberg (Mercedes)", "pole Bahrein 2016": "Lewis Hamilton (Mercedes)",
"vincitore Cina 2016": "Nico Rosberg (Mercedes)", "pole Cina 2016": "Nico Rosberg (Mercedes)",
"vincitore Russia 2016": "Nico Rosberg (Mercedes)", "pole Russia 2016": "Nico Rosberg (Mercedes)",
"vincitore Spagna 2016": "Max Verstappen (Red Bull)", "pole Spagna 2016": "Lewis Hamilton (Mercedes)",
"vincitore Monaco 2016": "Lewis Hamilton (Mercedes)", "pole Monaco 2016": "Daniel Ricciardo (Red Bull)",
"vincitore Canada 2016": "Lewis Hamilton (Mercedes)", "pole Canada 2016": "Lewis Hamilton (Mercedes)",
"vincitore Europa 2016": "Nico Rosberg (Mercedes)", "pole Europa 2016": "Nico Rosberg (Mercedes)",
"vincitore Austria 2016": "Lewis Hamilton (Mercedes)", "pole Austria 2016": "Lewis Hamilton (Mercedes)",
"vincitore Gran Bretagna 2016": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2016": "Lewis Hamilton (Mercedes)",
"vincitore Ungheria 2016": "Lewis Hamilton (Mercedes)", "pole Ungheria 2016": "Nico Rosberg (Mercedes)",
"vincitore Germania 2016": "Lewis Hamilton (Mercedes)", "pole Germania 2016": "Nico Rosberg (Mercedes)",
"vincitore Belgio 2016": "Nico Rosberg (Mercedes)", "pole Belgio 2016": "Nico Rosberg (Mercedes)",
"vincitore Italia 2016": "Nico Rosberg (Mercedes)", "pole Italia 2016": "Lewis Hamilton (Mercedes)",
"vincitore Singapore 2016": "Nico Rosberg (Mercedes)", "pole Singapore 2016": "Nico Rosberg (Mercedes)",
"vincitore Malesia 2016": "Daniel Ricciardo (Red Bull)", "pole Malesia 2016": "Lewis Hamilton (Mercedes)",
"vincitore Giappone 2016": "Nico Rosberg (Mercedes)", "pole Giappone 2016": "Nico Rosberg (Mercedes)",
"vincitore Stati Uniti 2016": "Lewis Hamilton (Mercedes)", "pole Stati Uniti 2016": "Lewis Hamilton (Mercedes)",
"vincitore Messico 2016": "Lewis Hamilton (Mercedes)", "pole Messico 2016": "Lewis Hamilton (Mercedes)",
"vincitore Brasile 2016": "Lewis Hamilton (Mercedes)", "pole Brasile 2016": "Lewis Hamilton (Mercedes)",
"vincitore Abu Dhabi 2016": "Lewis Hamilton (Mercedes)", "pole Abu Dhabi 2016": "Lewis Hamilton (Mercedes)",

// --- STAGIONE 2017 ---
"campione 2017": "Lewis Hamilton (Mercedes)",
"vincitore Australia 2017": "Sebastian Vettel (Ferrari)", "pole Australia 2017": "Lewis Hamilton (Mercedes)",
"vincitore Cina 2017": "Lewis Hamilton (Mercedes)", "pole Cina 2017": "Lewis Hamilton (Mercedes)",
"vincitore Bahrein 2017": "Sebastian Vettel (Ferrari)", "pole Bahrein 2017": "Valtteri Bottas (Mercedes)",
"vincitore Russia 2017": "Valtteri Bottas (Mercedes)", "pole Russia 2017": "Sebastian Vettel (Ferrari)",
"vincitore Spagna 2017": "Lewis Hamilton (Mercedes)", "pole Spagna 2017": "Lewis Hamilton (Mercedes)",
"vincitore Monaco 2017": "Sebastian Vettel (Ferrari)", "pole Monaco 2017": "Kimi Raikkonen (Ferrari)",
"vincitore Canada 2017": "Lewis Hamilton (Mercedes)", "pole Canada 2017": "Lewis Hamilton (Mercedes)",
"vincitore Azerbaigian 2017": "Daniel Ricciardo (Red Bull)", "pole Azerbaigian 2017": "Lewis Hamilton (Mercedes)",
"vincitore Austria 2017": "Valtteri Bottas (Mercedes)", "pole Austria 2017": "Valtteri Bottas (Mercedes)",
"vincitore Gran Bretagna 2017": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2017": "Lewis Hamilton (Mercedes)",
"vincitore Ungheria 2017": "Sebastian Vettel (Ferrari)", "pole Ungheria 2017": "Sebastian Vettel (Ferrari)",
"vincitore Belgio 2017": "Lewis Hamilton (Mercedes)", "pole Belgio 2017": "Lewis Hamilton (Mercedes)",
"vincitore Italia 2017": "Lewis Hamilton (Mercedes)", "pole Italia 2017": "Lewis Hamilton (Mercedes)",
"vincitore Singapore 2017": "Lewis Hamilton (Mercedes)", "pole Singapore 2017": "Sebastian Vettel (Ferrari)",
"vincitore Malesia 2017": "Max Verstappen (Red Bull)", "pole Malesia 2017": "Lewis Hamilton (Mercedes)",
"vincitore Giappone 2017": "Lewis Hamilton (Mercedes)", "pole Giappone 2017": "Lewis Hamilton (Mercedes)",
"vincitore Stati Uniti 2017": "Lewis Hamilton (Mercedes)", "pole Stati Uniti 2017": "Lewis Hamilton (Mercedes)",
"vincitore Messico 2017": "Max Verstappen (Red Bull)", "pole Messico 2017": "Sebastian Vettel (Ferrari)",
"vincitore Brasile 2017": "Sebastian Vettel (Ferrari)", "pole Brasile 2017": "Valtteri Bottas (Mercedes)",
"vincitore Abu Dhabi 2017": "Valtteri Bottas (Mercedes)", "pole Abu Dhabi 2017": "Valtteri Bottas (Mercedes)",

// --- STAGIONE 2018 ---
"campione 2018": "Lewis Hamilton (Mercedes)",
"vincitore Australia 2018": "Sebastian Vettel (Ferrari)", "pole Australia 2018": "Lewis Hamilton (Mercedes)",
"vincitore Bahrein 2018": "Sebastian Vettel (Ferrari)", "pole Bahrein 2018": "Sebastian Vettel (Ferrari)",
"vincitore Cina 2018": "Daniel Ricciardo (Red Bull)", "pole Cina 2018": "Sebastian Vettel (Ferrari)",
"vincitore Azerbaigian 2018": "Lewis Hamilton (Mercedes)", "pole Azerbaigian 2018": "Sebastian Vettel (Ferrari)",
"vincitore Spagna 2018": "Lewis Hamilton (Mercedes)", "pole Spagna 2018": "Lewis Hamilton (Mercedes)",
"vincitore Monaco 2018": "Daniel Ricciardo (Red Bull)", "pole Monaco 2018": "Daniel Ricciardo (Red Bull)",
"vincitore Canada 2018": "Sebastian Vettel (Ferrari)", "pole Canada 2018": "Sebastian Vettel (Ferrari)",
"vincitore Francia 2018": "Lewis Hamilton (Mercedes)", "pole Francia 2018": "Lewis Hamilton (Mercedes)",
"vincitore Austria 2018": "Max Verstappen (Red Bull)", "pole Austria 2018": "Valtteri Bottas (Mercedes)",
"vincitore Gran Bretagna 2018": "Sebastian Vettel (Ferrari)", "pole Gran Bretagna 2018": "Lewis Hamilton (Mercedes)",
"vincitore Germania 2018": "Lewis Hamilton (Mercedes)", "pole Germania 2018": "Sebastian Vettel (Ferrari)",
"vincitore Ungheria 2018": "Lewis Hamilton (Mercedes)", "pole Ungheria 2018": "Lewis Hamilton (Mercedes)",
"vincitore Belgio 2018": "Sebastian Vettel (Ferrari)", "pole Belgio 2018": "Lewis Hamilton (Mercedes)",
"vincitore Italia 2018": "Lewis Hamilton (Mercedes)", "pole Italia 2018": "Kimi Raikkonen (Ferrari)",
"vincitore Singapore 2018": "Lewis Hamilton (Mercedes)", "pole Singapore 2018": "Lewis Hamilton (Mercedes)",
"vincitore Russia 2018": "Valtteri Bottas (Mercedes)", "pole Russia 2018": "Valtteri Bottas (Mercedes)",
"vincitore Giappone 2018": "Lewis Hamilton (Mercedes)", "pole Giappone 2018": "Lewis Hamilton (Mercedes)",
"vincitore Stati Uniti 2018": "Kimi Raikkonen (Ferrari)", "pole Stati Uniti 2018": "Lewis Hamilton (Mercedes)",
"vincitore Messico 2018": "Max Verstappen (Red Bull)", "pole Messico 2018": "Daniel Ricciardo (Red Bull)",
"vincitore Brasile 2018": "Lewis Hamilton (Mercedes)", "pole Brasile 2018": "Lewis Hamilton (Mercedes)",
"vincitore Abu Dhabi 2018": "Lewis Hamilton (Mercedes)", "pole Abu Dhabi 2018": "Lewis Hamilton (Mercedes)",

// --- STAGIONE 2019 ---
"campione 2019": "Lewis Hamilton (Mercedes)",
"vincitore Australia 2019": "Valtteri Bottas (Mercedes)", "pole Australia 2019": "Lewis Hamilton (Mercedes)",
"vincitore Bahrein 2019": "Lewis Hamilton (Mercedes)", "pole Bahrein 2019": "Charles Leclerc (Ferrari)",
"vincitore Cina 2019": "Lewis Hamilton (Mercedes)", "pole Cina 2019": "Valtteri Bottas (Mercedes)",
"vincitore Azerbaigian 2019": "Valtteri Bottas (Mercedes)", "pole Azerbaigian 2019": "Valtteri Bottas (Mercedes)",
"vincitore Spagna 2019": "Lewis Hamilton (Mercedes)", "pole Spagna 2019": "Valtteri Bottas (Mercedes)",
"vincitore Monaco 2019": "Lewis Hamilton (Mercedes)", "pole Monaco 2019": "Lewis Hamilton (Mercedes)",
"vincitore Canada 2019": "Lewis Hamilton (Mercedes)", "pole Canada 2019": "Sebastian Vettel (Ferrari)",
"vincitore Francia 2019": "Lewis Hamilton (Mercedes)", "pole Francia 2019": "Lewis Hamilton (Mercedes)",
"vincitore Austria 2019": "Max Verstappen (Red Bull)", "pole Austria 2019": "Charles Leclerc (Ferrari)",
"vincitore Gran Bretagna 2019": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2019": "Valtteri Bottas (Mercedes)",
"vincitore Germania 2019": "Max Verstappen (Red Bull)", "pole Germania 2019": "Lewis Hamilton (Mercedes)",
"vincitore Ungheria 2019": "Lewis Hamilton (Mercedes)", "pole Ungheria 2019": "Max Verstappen (Red Bull)",
"vincitore Belgio 2019": "Charles Leclerc (Ferrari)", "pole Belgio 2019": "Charles Leclerc (Ferrari)",
"vincitore Italia 2019": "Charles Leclerc (Ferrari)", "pole Italia 2019": "Charles Leclerc (Ferrari)",
"vincitore Singapore 2019": "Sebastian Vettel (Ferrari)", "pole Singapore 2019": "Charles Leclerc (Ferrari)",
"vincitore Russia 2019": "Lewis Hamilton (Mercedes)", "pole Russia 2019": "Charles Leclerc (Ferrari)",
"vincitore Giappone 2019": "Valtteri Bottas (Mercedes)", "pole Giappone 2019": "Sebastian Vettel (Ferrari)",
"vincitore Messico 2019": "Lewis Hamilton (Mercedes)", "pole Messico 2019": "Charles Leclerc (Ferrari)",
"vincitore Stati Uniti 2019": "Valtteri Bottas (Mercedes)", "pole Stati Uniti 2019": "Valtteri Bottas (Mercedes)",
"vincitore Brasile 2019": "Max Verstappen (Red Bull)", "pole Brasile 2019": "Max Verstappen (Red Bull)",
"vincitore Abu Dhabi 2019": "Lewis Hamilton (Mercedes)", "pole Abu Dhabi 2019": "Lewis Hamilton (Mercedes)",

// --- STAGIONE 2020 ---
"campione 2020": "Lewis Hamilton (Mercedes)",
"vincitore Austria 2020": "Valtteri Bottas (Mercedes)", "pole Austria 2020": "Valtteri Bottas (Mercedes)",
"vincitore Stiria 2020": "Lewis Hamilton (Mercedes)", "pole Stiria 2020": "Lewis Hamilton (Mercedes)",
"vincitore Ungheria 2020": "Lewis Hamilton (Mercedes)", "pole Ungheria 2020": "Lewis Hamilton (Mercedes)",
"vincitore Gran Bretagna 2020": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2020": "Lewis Hamilton (Mercedes)",
"vincitore 70 Anniversario 2020": "Max Verstappen (Red Bull)", "pole 70 Anniversario 2020": "Valtteri Bottas (Mercedes)",
"vincitore Spagna 2020": "Lewis Hamilton (Mercedes)", "pole Spagna 2020": "Lewis Hamilton (Mercedes)",
"vincitore Belgio 2020": "Lewis Hamilton (Mercedes)", "pole Belgio 2020": "Lewis Hamilton (Mercedes)",
"vincitore Italia 2020": "Pierre Gasly (AlphaTauri)", "pole Italia 2020": "Lewis Hamilton (Mercedes)",
"vincitore Toscana 2020": "Lewis Hamilton (Mercedes)", "pole Toscana 2020": "Lewis Hamilton (Mercedes)",
"vincitore Russia 2020": "Valtteri Bottas (Mercedes)", "pole Russia 2020": "Lewis Hamilton (Mercedes)",
"vincitore Eifel 2020": "Lewis Hamilton (Mercedes)", "pole Eifel 2020": "Valtteri Bottas (Mercedes)",
"vincitore Portogallo 2020": "Lewis Hamilton (Mercedes)", "pole Portogallo 2020": "Lewis Hamilton (Mercedes)",
"vincitore Emilia-Romagna 2020": "Lewis Hamilton (Mercedes)", "pole Emilia-Romagna 2020": "Valtteri Bottas (Mercedes)",
"vincitore Turchia 2020": "Lewis Hamilton (Mercedes)", "pole Turchia 2020": "Lance Stroll (Racing Point)",
"vincitore Bahrain 2020": "Lewis Hamilton (Mercedes)", "pole Bahrain 2020": "Lewis Hamilton (Mercedes)",
"vincitore Sakhir 2020": "Sergio Perez (Racing Point)", "pole Sakhir 2020": "Valtteri Bottas (Mercedes)",
"vincitore Abu Dhabi 2020": "Max Verstappen (Red Bull)", "pole Abu Dhabi 2020": "Max Verstappen (Red Bull)",

// --- STAGIONE 2021 ---
"campione 2021": "Max Verstappen (Red Bull)",
"vincitore Bahrain 2021": "Lewis Hamilton (Mercedes)", "pole Bahrain 2021": "Max Verstappen (Red Bull)",
"vincitore Emilia-Romagna 2021": "Max Verstappen (Red Bull)", "pole Emilia-Romagna 2021": "Lewis Hamilton (Mercedes)",
"vincitore Portogallo 2021": "Lewis Hamilton (Mercedes)", "pole Portogallo 2021": "Valtteri Bottas (Mercedes)",
"vincitore Spagna 2021": "Lewis Hamilton (Mercedes)", "pole Spagna 2021": "Lewis Hamilton (Mercedes)",
"vincitore Monaco 2021": "Max Verstappen (Red Bull)", "pole Monaco 2021": "Charles Leclerc (Ferrari)",
"vincitore Azerbaigian 2021": "Sergio Perez (Red Bull)", "pole Azerbaigian 2021": "Charles Leclerc (Ferrari)",
"vincitore Francia 2021": "Max Verstappen (Red Bull)", "pole Francia 2021": "Max Verstappen (Red Bull)",
"vincitore Stiria 2021": "Max Verstappen (Red Bull)", "pole Stiria 2021": "Max Verstappen (Red Bull)",
"vincitore Austria 2021": "Max Verstappen (Red Bull)", "pole Austria 2021": "Max Verstappen (Red Bull)",
"vincitore Gran Bretagna 2021": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2021": "Max Verstappen (Red Bull)",
"vincitore Ungheria 2021": "Esteban Ocon (Alpine)", "pole Ungheria 2021": "Lewis Hamilton (Mercedes)",
"vincitore Belgio 2021": "Max Verstappen (Red Bull)", "pole Belgio 2021": "Max Verstappen (Red Bull)",
"vincitore Paesi Bassi 2021": "Max Verstappen (Red Bull)", "pole Paesi Bassi 2021": "Max Verstappen (Red Bull)",
"vincitore Italia 2021": "Daniel Ricciardo (McLaren)", "pole Italia 2021": "Max Verstappen (Red Bull)",
"vincitore Russia 2021": "Lewis Hamilton (Mercedes)", "pole Russia 2021": "Lando Norris (McLaren)",
"vincitore Turchia 2021": "Valtteri Bottas (Mercedes)", "pole Turchia 2021": "Lewis Hamilton (Mercedes)",
"vincitore Stati Uniti 2021": "Max Verstappen (Red Bull)", "pole Stati Uniti 2021": "Max Verstappen (Red Bull)",
"vincitore Messico 2021": "Max Verstappen (Red Bull)", "pole Messico 2021": "Valtteri Bottas (Mercedes)",
"vincitore Brasile 2021": "Lewis Hamilton (Mercedes)", "pole Brasile 2021": "Valtteri Bottas (Mercedes)",
"vincitore Qatar 2021": "Lewis Hamilton (Mercedes)", "pole Qatar 2021": "Lewis Hamilton (Mercedes)",
"vincitore Arabia Saudita 2021": "Lewis Hamilton (Mercedes)", "pole Arabia Saudita 2021": "Lewis Hamilton (Mercedes)",
"vincitore Abu Dhabi 2021": "Max Verstappen (Red Bull)", "pole Abu Dhabi 2021": "Max Verstappen (Red Bull)",

// --- STAGIONE 2022 ---
"campione 2022": "Max Verstappen (Red Bull)",
"vincitore Bahrain 2022": "Charles Leclerc (Ferrari)", "pole Bahrain 2022": "Charles Leclerc (Ferrari)",
"vincitore Arabia Saudita 2022": "Max Verstappen (Red Bull)", "pole Arabia Saudita 2022": "Sergio Perez (Red Bull)",
"vincitore Australia 2022": "Charles Leclerc (Ferrari)", "pole Australia 2022": "Charles Leclerc (Ferrari)",
"vincitore Emilia-Romagna 2022": "Max Verstappen (Red Bull)", "pole Emilia-Romagna 2022": "Max Verstappen (Red Bull)",
"vincitore Miami 2022": "Max Verstappen (Red Bull)", "pole Miami 2022": "Charles Leclerc (Ferrari)",
"vincitore Spagna 2022": "Max Verstappen (Red Bull)", "pole Spagna 2022": "Charles Leclerc (Ferrari)",
"vincitore Monaco 2022": "Sergio Perez (Red Bull)", "pole Monaco 2022": "Charles Leclerc (Ferrari)",
"vincitore Azerbaigian 2022": "Max Verstappen (Red Bull)", "pole Azerbaigian 2022": "Charles Leclerc (Ferrari)",
"vincitore Canada 2022": "Max Verstappen (Red Bull)", "pole Canada 2022": "Max Verstappen (Red Bull)",
"vincitore Gran Bretagna 2022": "Carlos Sainz (Ferrari)", "pole Gran Bretagna 2022": "Carlos Sainz (Ferrari)",
"vincitore Austria 2022": "Charles Leclerc (Ferrari)", "pole Austria 2022": "Max Verstappen (Red Bull)",
"vincitore Francia 2022": "Max Verstappen (Red Bull)", "pole Francia 2022": "Charles Leclerc (Ferrari)",
"vincitore Ungheria 2022": "Max Verstappen (Red Bull)", "pole Ungheria 2022": "George Russell (Mercedes)",
"vincitore Belgio 2022": "Max Verstappen (Red Bull)", "pole Belgio 2022": "Carlos Sainz (Ferrari)",
"vincitore Paesi Bassi 2022": "Max Verstappen (Red Bull)", "pole Paesi Bassi 2022": "Max Verstappen (Red Bull)",
"vincitore Italia 2022": "Max Verstappen (Red Bull)", "pole Italia 2022": "Charles Leclerc (Ferrari)",
"vincitore Singapore 2022": "Sergio Perez (Red Bull)", "pole Singapore 2022": "Charles Leclerc (Ferrari)",
"vincitore Giappone 2022": "Max Verstappen (Red Bull)", "pole Giappone 2022": "Max Verstappen (Red Bull)",
"vincitore Stati Uniti 2022": "Max Verstappen (Red Bull)", "pole Stati Uniti 2022": "Carlos Sainz (Ferrari)",
"vincitore Messico 2022": "Max Verstappen (Red Bull)", "pole Messico 2022": "Max Verstappen (Red Bull)",
"vincitore Brasile 2022": "George Russell (Mercedes)", "pole Brasile 2022": "Kevin Magnussen (Haas)",
"vincitore Abu Dhabi 2022": "Max Verstappen (Red Bull)", "pole Abu Dhabi 2022": "Max Verstappen (Red Bull)",

// --- STAGIONE 2023 ---
"campione 2023": "Max Verstappen (Red Bull)",
"vincitore Bahrain 2023": "Max Verstappen (Red Bull)", "pole Bahrain 2023": "Max Verstappen (Red Bull)",
"vincitore Arabia Saudita 2023": "Sergio Perez (Red Bull)", "pole Arabia Saudita 2023": "Sergio Perez (Red Bull)",
"vincitore Australia 2023": "Max Verstappen (Red Bull)", "pole Australia 2023": "Max Verstappen (Red Bull)",
"vincitore Azerbaigian 2023": "Sergio Perez (Red Bull)", "pole Azerbaigian 2023": "Charles Leclerc (Ferrari)",
"vincitore Miami 2023": "Max Verstappen (Red Bull)", "pole Miami 2023": "Sergio Perez (Red Bull)",
"vincitore Monaco 2023": "Max Verstappen (Red Bull)", "pole Monaco 2023": "Max Verstappen (Red Bull)",
"vincitore Spagna 2023": "Max Verstappen (Red Bull)", "pole Spagna 2023": "Max Verstappen (Red Bull)",
"vincitore Canada 2023": "Max Verstappen (Red Bull)", "pole Canada 2023": "Max Verstappen (Red Bull)",
"vincitore Austria 2023": "Max Verstappen (Red Bull)", "pole Austria 2023": "Max Verstappen (Red Bull)",
"vincitore Gran Bretagna 2023": "Max Verstappen (Red Bull)", "pole Gran Bretagna 2023": "Max Verstappen (Red Bull)",
"vincitore Ungheria 2023": "Max Verstappen (Red Bull)", "pole Ungheria 2023": "Lewis Hamilton (Mercedes)",
"vincitore Belgio 2023": "Max Verstappen (Red Bull)", "pole Belgio 2023": "Charles Leclerc (Ferrari)",
"vincitore Paesi Bassi 2023": "Max Verstappen (Red Bull)", "pole Paesi Bassi 2023": "Max Verstappen (Red Bull)",
"vincitore Italia 2023": "Max Verstappen (Red Bull)", "pole Italia 2023": "Carlos Sainz (Ferrari)",
"vincitore Singapore 2023": "Carlos Sainz (Ferrari)", "pole Singapore 2023": "Carlos Sainz (Ferrari)",
"vincitore Giappone 2023": "Max Verstappen (Red Bull)", "pole Giappone 2023": "Max Verstappen (Red Bull)",
"vincitore Qatar 2023": "Max Verstappen (Red Bull)", "pole Qatar 2023": "Max Verstappen (Red Bull)",
"vincitore Stati Uniti 2023": "Max Verstappen (Red Bull)", "pole Stati Uniti 2023": "Charles Leclerc (Ferrari)",
"vincitore Messico 2023": "Max Verstappen (Red Bull)", "pole Messico 2023": "Charles Leclerc (Ferrari)",
"vincitore Brasile 2023": "Max Verstappen (Red Bull)", "pole Brasile 2023": "Max Verstappen (Red Bull)",
"vincitore Las Vegas 2023": "Max Verstappen (Red Bull)", "pole Las Vegas 2023": "Charles Leclerc (Ferrari)",
"vincitore Abu Dhabi 2023": "Max Verstappen (Red Bull)", "pole Abu Dhabi 2023": "Max Verstappen (Red Bull)",

// --- STAGIONE 2024 ---
"campione 2024": "Max Verstappen (Red Bull)",
"vincitore Bahrain 2024": "Max Verstappen (Red Bull)", "pole Bahrain 2024": "Max Verstappen (Red Bull)",
"vincitore Arabia Saudita 2024": "Max Verstappen (Red Bull)", "pole Arabia Saudita 2024": "Max Verstappen (Red Bull)",
"vincitore Australia 2024": "Carlos Sainz (Ferrari)", "pole Australia 2024": "Max Verstappen (Red Bull)",
"vincitore Giappone 2024": "Max Verstappen (Red Bull)", "pole Giappone 2024": "Max Verstappen (Red Bull)",
"vincitore Cina 2024": "Max Verstappen (Red Bull)", "pole Cina 2024": "Max Verstappen (Red Bull)",
"vincitore Miami 2024": "Lando Norris (McLaren)", "pole Miami 2024": "Max Verstappen (Red Bull)",
"vincitore Emilia-Romagna 2024": "Max Verstappen (Red Bull)", "pole Emilia-Romagna 2024": "Max Verstappen (Red Bull)",
"vincitore Monaco 2024": "Charles Leclerc (Ferrari)", "pole Monaco 2024": "Charles Leclerc (Ferrari)",
"vincitore Canada 2024": "Max Verstappen (Red Bull)", "pole Canada 2024": "George Russell (Mercedes)",
"vincitore Spagna 2024": "Max Verstappen (Red Bull)", "pole Spagna 2024": "Lando Norris (McLaren)",
"vincitore Austria 2024": "George Russell (Mercedes)", "pole Austria 2024": "Max Verstappen (Red Bull)",
"vincitore Gran Bretagna 2024": "Lewis Hamilton (Mercedes)", "pole Gran Bretagna 2024": "George Russell (Mercedes)",
"vincitore Ungheria 2024": "Oscar Piastri (McLaren)", "pole Ungheria 2024": "Lando Norris (McLaren)",
"vincitore Belgio 2024": "Lewis Hamilton (Mercedes)", "pole Belgio 2024": "Charles Leclerc (Ferrari)",
"vincitore Paesi Bassi 2024": "Lando Norris (McLaren)", "pole Paesi Bassi 2024": "Lando Norris (McLaren)",
"vincitore Italia 2024": "Charles Leclerc (Ferrari)", "pole Italia 2024": "Lando Norris (McLaren)",
"vincitore Azerbaigian 2024": "Oscar Piastri (McLaren)", "pole Azerbaigian 2024": "Charles Leclerc (Ferrari)",
"vincitore Singapore 2024": "Lando Norris (McLaren)", "pole Singapore 2024": "Lando Norris (McLaren)",
"vincitore Stati Uniti 2024": "Charles Leclerc (Ferrari)", "pole Stati Uniti 2024": "Lando Norris (McLaren)",
"vincitore Messico 2024": "Carlos Sainz (Ferrari)", "pole Messico 2024": "Carlos Sainz (Ferrari)",
"vincitore Brasile 2024": "Max Verstappen (Red Bull)", "pole Brasile 2024": "Lando Norris (McLaren)",
"vincitore Las Vegas 2024": "George Russell (Mercedes)", "pole Las Vegas 2024": "George Russell (Mercedes)",
"vincitore Qatar 2024": "Max Verstappen (Red Bull)", "pole Qatar 2024": "Max Verstappen (Red Bull)",
"vincitore Abu Dhabi 2024": "Lando Norris (McLaren)", "pole Abu Dhabi 2024": "Lando Norris (McLaren)",

// --- STAGIONE 2025 (Database Completo 24 Gare) ---
"campione 2025": "Lando Norris (McLaren)",
"vincitore Australia 2025": "Lando Norris (McLaren)", "pole Australia 2025": "Lando Norris (McLaren)",
"vincitore Cina 2025": "Oscar Piastri (McLaren)", "pole Cina 2025": "Oscar Piastri (McLaren)",
"vincitore Giappone 2025": "Max Verstappen (Red Bull)", "pole Giappone 2025": "Max Verstappen (Red Bull)",
"vincitore Bahrain 2025": "Oscar Piastri (McLaren)", "pole Bahrain 2025": "Oscar Piastri (McLaren)",
"vincitore Arabia Saudita 2025": "Oscar Piastri (McLaren)", "pole Arabia Saudita 2025": "Lando Norris (McLaren)",
"vincitore Miami 2025": "Oscar Piastri (McLaren)", "pole Miami 2025": "Oscar Piastri (McLaren)",
"vincitore Emilia-Romagna 2025": "Lando Norris (McLaren)", "pole Emilia-Romagna 2025": "Lando Norris (McLaren)",
"vincitore Monaco 2025": "Lando Norris (McLaren)", "pole Monaco 2025": "Lando Norris (McLaren)",
"vincitore Spagna 2025": "Max Verstappen (Red Bull)", "pole Spagna 2025": "Max Verstappen (Red Bull)",
"vincitore Canada 2025": "Lando Norris (McLaren)", "pole Canada 2025": "George Russell (Mercedes)",
"vincitore Austria 2025": "Oscar Piastri (McLaren)", "pole Austria 2025": "Max Verstappen (Red Bull)",
"vincitore Gran Bretagna 2025": "Lando Norris (McLaren)", "pole Gran Bretagna 2025": "Lando Norris (McLaren)",
"vincitore Ungheria 2025": "Oscar Piastri (McLaren)", "pole Ungheria 2025": "Lando Norris (McLaren)",
"vincitore Belgio 2025": "Lewis Hamilton (Mercedes)", "pole Belgio 2025": "Charles Leclerc (Ferrari)",
"vincitore Paesi Bassi 2025": "Lando Norris (McLaren)", "pole Paesi Bassi 2025": "Lando Norris (McLaren)",
"vincitore Italia 2025": "Charles Leclerc (Ferrari)", "pole Italia 2025": "Lando Norris (McLaren)",
"vincitore Azerbaigian 2025": "Oscar Piastri (McLaren)", "pole Azerbaigian 2025": "Charles Leclerc (Ferrari)",
"vincitore Singapore 2025": "Lando Norris (McLaren)", "pole Singapore 2025": "Lando Norris (McLaren)",
"vincitore Stati Uniti 2025": "Max Verstappen (Red Bull)", "pole Stati Uniti 2025": "Max Verstappen (Red Bull)",
"vincitore Messico 2025": "Lando Norris (McLaren)", "pole Messico 2025": "Max Verstappen (Red Bull)",
"vincitore Brasile 2025": "Max Verstappen (Red Bull)", "pole Brasile 2025": "Lando Norris (McLaren)",
"vincitore Las Vegas 2025": "George Russell (Mercedes)", "pole Las Vegas 2025": "George Russell (Mercedes)",
"vincitore Qatar 2025": "Max Verstappen (Red Bull)", "pole Qatar 2025": "Max Verstappen (Red Bull)",
"vincitore Abu Dhabi 2025": "Max verstappen (Red Bull)", "pole Abu Dhabi 2025": "Max Verstappen (Red Bull)",

};

function cerca() {
    let query = document.getElementById('query').value.trim();
    const output = document.getElementById('risultato');
    if (database[query]) {
        output.innerHTML = `<span style="color: #00ff00;">✔ RISULTATO:</span> ${database[query]}`;
    } else {
        output.innerHTML = `<span style="color: #ffcc00;">⚠ DATO NON TROVATO:</span> Verifica le maiuscole (es. 'vincitore Brasile 2008')`;
    }
}

// --- CONFIGURAZIONE QUIZ ---
const domandeEasy = [
    { q: "Chi ha vinto il mondiale 2021?", options: ["Hamilton", "Verstappen", "Bottas", "Perez"], a: 1 },
    { q: "Quanti mondiali ha vinto Schumacher?", options: ["5", "6", "7", "8"], a: 2 },
    { q: "Colore della Ferrari?", options: ["Blu", "Verde", "Rosso", "Giallo"], a: 2 },
    { q: "Chi è l'ultimo campione Ferrari?", options: ["Alonso", "Vettel", "Schumacher", "Raikkonen"], a: 3 },
    { q: "In che anno è morto Senna?", options: ["1992", "1993", "1994", "1995"], a: 2 },
    { q: "Scuderia di Lewis Hamilton nel 2024?", options: ["Ferrari", "Mercedes", "Red Bull", "McLaren"], a: 1 },
    { q: "Chi ha vinto a Monaco nel 2024?", options: ["Leclerc", "Sainz", "Norris", "Verstappen"], a: 0 },
    { q: "Quanti titoli ha vinto Alonso?", options: ["1", "2", "3", "4"], a: 1 },
    { q: "Dove si corre il GP d'Italia?", options: ["Imola", "Monza", "Mugello", "Vallelunga"], a: 1 },
    { q: "Chi è il pilota più giovane a vincere un GP?", options: ["Vettel", "Norris", "Verstappen", "Leclerc"], a: 2 },
    { q: "Nazionalità di Max Verstappen?", options: ["Tedesca", "Belga", "Olandese", "Austriaca"], a: 2 },
    { q: "Cosa significa DRS?", options: ["Drive Real Speed", "Drag Reduction System", "Direct Racing System", "Data Recovery"], a: 1 },
    { q: "Scuderia che usa il colore Papaya?", options: ["Ferrari", "McLaren", "Alpine", "Haas"], a: 1 },
    { q: "Chi ha vinto il mondiale 2009?", options: ["Vettel", "Hamilton", "Button", "Raikkonen"], a: 2 },
    { q: "Quante marce ha una F1 moderna?", options: ["6", "7", "8", "9"], a: 2 },
    { q: "Chi ha vinto il mondiale 2025?", options: ["Norris", "Verstappen", "Piastri", "Leclerc"], a: 0 },
    { q: "In che anno è iniziata l'era ibrida?", options: ["2012", "2014", "2016", "2018"], a: 1 },
    { q: "Chi è soprannominato 'The Iceman'?", options: ["Hakkinen", "Bottas", "Raikkonen", "Rosberg"], a: 2 },
    { q: "Quale scuderia ha vinto 8 titoli costruttori di fila?", options: ["Ferrari", "Mercedes", "Red Bull", "Williams"], a: 1 },
    { q: "Città del GP del Brasile?", options: ["Rio", "Brasilia", "San Paolo", "Santos"], a: 2 },
    { q: "Cosa si usa per proteggere la testa del pilota?", options: ["Halo", "HANS", "KERS", "Aeroscreen"], a: 0 },
    { q: "Chi ha vinto a Monza nel 2020?", options: ["Gasly", "Sainz", "Stroll", "Hamilton"], a: 0 },
    { q: "Punti per il primo classificato?", options: ["10", "15", "18", "25"], a: 3 },
    { q: "Chi detiene il record di Pole totali?", options: ["Schumacher", "Senna", "Hamilton", "Vettel"], a: 2 },
    { q: "Quale GP si corre di notte?", options: ["Monaco", "Singapore", "Spa", "Suzuka"], a: 1 },
    { q: "Quante scuderie corrono in F1 (solitamente)?", options: ["8", "10", "12", "11"], a: 1 },
    { q: "Chi è il compagno di Leclerc nel 2024?", options: ["Hamilton", "Sainz", "Bearman", "Perez"], a: 1 },
    { q: "Cosa indica la bandiera a scacchi?", options: ["Pericolo", "Ultimo giro", "Fine gara", "Pit stop"], a: 2 },
    { q: "Qual è il circuito più lungo?", options: ["Monza", "Baku", "Spa", "Monaco"], a: 2 },
    { q: "In che anno Vettel ha vinto il primo titolo?", options: ["2009", "2010", "2011", "2012"], a: 1 }
];

const domandeUltimate = [
    { q: "Chi ha vinto il GP d'Europa 1997 a Jerez?", options: ["Schumacher", "Villeneuve", "Hakkinen", "Coulthard"], a: 2 },
    { q: "Quale pilota ha vinto partendo dalla 22esima posizione?", options: ["Watson", "Raikkonen", "Verstappen", "Perez"], a: 0 },
    { q: "In che anno fu introdotto il rifornimento di carburante per la prima volta?", options: ["1982", "1994", "2010", "1950"], a: 0 },
    { q: "Motore della scuderia Brawn GP nel 2009?", options: ["Honda", "Ferrari", "Mercedes", "Renault"], a: 2 },
    { q: "Chi detiene il record di podi consecutivi?", options: ["Hamilton", "Verstappen", "Schumacher", "Alonso"], a: 2 },
    { q: "Quale circuito ospitò il GP del Pacifico negli anni '90?", options: ["Okayama", "Suzuka", "Fuji", "Sepang"], a: 0 },
    { q: "Chi vinse l'ultimo GP con un motore V10?", options: ["Alonso", "Schumacher", "Raikkonen", "Fisichella"], a: 0 },
    { q: "Quanti cilindri aveva il motore della Ferrari 641 di Prost?", options: ["8", "10", "12", "6"], a: 2 },
    { q: "In che anno fu rimosso il controllo di trazione definitivamente?", options: ["2004", "2008", "2014", "1994"], a: 1 },
    { q: "Chi è l'unico pilota ad aver vinto il mondiale postumo?", options: ["Senna", "Rindt", "Clark", "Ascari"], a: 1 },
    { q: "Quale pilota ha fatto più giri veloci nella storia?", options: ["Hamilton", "Schumacher", "Raikkonen", "Prost"], a: 1 },
    { q: "Chi vinse il GP del Belgio 1998 sotto il diluvio?", options: ["Hill", "Schumacher", "Hakkinen", "Jordan"], a: 0 },
    { q: "Quale scuderia usava il rivoluzionario cambio a 7 marce nel 1991?", options: ["Ferrari", "McLaren", "Williams", "Benetton"], a: 2 },
    { q: "In che anno debuttò il sistema KERS?", options: ["2007", "2008", "2009", "2011"], a: 2 },
    { q: "Chi ha vinto il primo GP della storia in Bahrain (2004)?", options: ["Schumacher", "Barrichello", "Button", "Alonso"], a: 0 },
    { q: "Quale pilota fece la pole al debutto assoluto in F1?", options: ["Villeneuve", "Hamilton", "Andretti", "Perez"], a: 2 },
    { q: "In che anno è stata usata la 'Six-Wheeler' Tyrrell P34?", options: ["1972", "1976", "1980", "1984"], a: 1 },
    { q: "Chi vinse a Monza nel 1999 dopo il pianto di Hakkinen?", options: ["Frentzen", "Schumacher", "Irvine", "Salo"], a: 0 },
    { q: "Record di vittorie consecutive in una stagione?", options: ["Vettel (9)", "Verstappen (10)", "Schumacher (7)", "Ascari (7)"], a: 1 },
    { q: "Quale scuderia schierò la 'Fan Car' (auto ventilatore) nel 1978?", options: ["Lotus", "Brabham", "Tyrrell", "Ferrari"], a: 1 },
    { q: "Chi è l'ultimo vincitore con una scuderia privata non legata a costruttori?", options: ["Maldonado", "Gasly", "Ricciardo", "Fisichella"], a: 0 },
    { q: "In che anno debuttò il sistema HANS obbligatorio?", options: ["2001", "2003", "2005", "1995"], a: 1 },
    { q: "Quale pilota ha corso più GP con la stessa scuderia?", options: ["Schumacher", "Hamilton", "Verstappen", "Alonso"], a: 1 },
    { q: "Chi vinse il GP USA 2005 (gara con sole 6 auto)?", options: ["Schumacher", "Barrichello", "Tiago Monteiro", "Karthikeyan"], a: 0 },
    { q: "Nazionalità di Robert Kubica?", options: ["Ceca", "Russa", "Polacca", "Ungherese"], a: 2 },
    { q: "Quante curve ha il vecchio Nurburgring (Nordschleife)?", options: ["154", "170", "147", "162"], a: 1 },
    { q: "Chi progettò la leggendaria McLaren MP4/4?", options: ["Newey", "Murray", "Byrne", "Head"], a: 1 },
    { q: "In che anno debuttò la safety car ufficiale?", options: ["1973", "1993", "1983", "2000"], a: 1 },
    { q: "Chi detiene il record di pole position in una stagione?", options: ["Mansell", "Vettel", "Verstappen", "Hamilton"], a: 1 },
    { q: "Quale pilota ha vinto il mondiale con il minor distacco (0.5 punti)?", options: ["Lauda", "Hunt", "Prost", "Rosberg"], a: 0 }
];

let domandeAttuali = [];
let indiceAttuale = 0;
let score = 0;
let errori = [];

function iniziaQuiz(livello) {
    // 1. Scegliamo le domande
    domandeAttuali = (livello === 'easy') ? domandeEasy : domandeUltimate;
    
    // 2. Reset variabili
    indiceAttuale = 0;
    score = 0;
    errori = [];

    // 3. Gestione visiva: nascondi i box scelta e mostra l'area quiz
    document.getElementById('easy-test-box').style.display = 'none';
    document.getElementById('ultimate-test-box').style.display = 'none';
    document.getElementById('quiz-display').style.display = 'block';

    mostraDomanda();
}

function mostraDomanda() {
    const area = document.getElementById('quiz-display');
    const d = domandeAttuali[indiceAttuale];

    let html = `<div id="quiz-area">`;
    html += `<h4 style="margin-top: 0;">Domanda ${indiceAttuale + 1} di ${domandeAttuali.length}</h4>`;
    html += `<p style="font-size: 1.1rem; margin-bottom: 20px;">${d.q}</p>`;

    d.options.forEach((opt, i) => {
        html += `<button class="quiz-option" onclick="controllaRisposta(${i})">${opt}</button>`;
    });

    html += `<button onclick="annullaQuiz()" style="margin-top: 25px; background: none; border: none; color: #666; cursor: pointer; text-decoration: underline; font-size: 0.8rem; display: block; width: 100%;">ANNULLA TEST E TORNA ALLA HOME</button>`;
    html += `</div>`;

    area.innerHTML = html;
}

function controllaRisposta(scelta) {
    const d = domandeAttuali[indiceAttuale];
    if (scelta === d.a) {
        score++;
    } else {
        errori.push({ domanda: d.q, corretta: d.options[d.a] });
    }

    indiceAttuale++;

    if (indiceAttuale < domandeAttuali.length) {
        mostraDomanda();
    } else {
        mostraRisultato();
    }
}

function mostraRisultato() {
    const area = document.getElementById('quiz-display');
    let rank = score >= 27 ? "LEGGENDA" : (score >= 18 ? "ESPERTO" : "NOVIZIO");

    let htmlErrori = "";
    if (errori.length > 0) {
        htmlErrori = `<div style="text-align: left; margin-top: 20px; font-size: 0.8rem; color: #bbb; max-height: 200px; overflow-y: auto; border-top: 1px solid #333; padding-top:10px;">`;
        htmlErrori += `<p style="color: red; font-weight: bold;">ANALISI DEGLI ERRORI:</p>`;
        errori.forEach(e => {
            htmlErrori += `<p>• ${e.domanda} <br> <span style="color: #00ff00;">→ Corretta: ${e.corretta}</span></p>`;
        });
        htmlErrori += `</div>`;
    }

    area.innerHTML = `
        <div id="quiz-area">
            <h3 style="color: red;">🏁 TEST COMPLETATO</h3>
            <p style="font-size: 1.5rem; margin: 10px 0;">Punteggio: ${score} / 30</p>
            <p>Valutazione: <strong>${rank}</strong></p>
            ${htmlErrori}
            <button class="btn" onclick="annullaQuiz()" style="margin-top:20px;">TORNA ALLA HOME</button>
        </div>
    `;
}

function annullaQuiz() {
    document.getElementById('easy-test-box').style.display = 'block';
    document.getElementById('ultimate-test-box').style.display = 'block';
    document.getElementById('quiz-display').style.display = 'none';
}