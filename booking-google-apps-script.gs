/**
 * Cartier Romero — Booking backend (Google Apps Script)
 * Runs under YOUR Google account and writes to YOUR personal calendar.
 * No servers, no API keys. See BOOKING-SETUP.md for the 5-minute setup.
 *
 * Endpoints (called by the website):
 *   GET  ?action=slots&date=YYYY-MM-DD   -> { ok:true, slots:[ISO,...], tz }
 *   POST {action:'book', start, name, email, phone, message} -> { ok:true } | { ok:false, error }
 */

// ---------- SETTINGS (edit these) ----------
var CAL_ID       = 'primary';              // 'primary' = your main calendar, or paste a specific calendar ID
var DURATION_MIN = 45;                     // length of each booking
var STEP_MIN     = 45;                     // gap between slot start times
var START_HOUR   = 9;                      // availability window start (24h, your calendar timezone)
var START_MIN    = 0;
var END_HOUR     = 11;                     // window end — last slot must FINISH by this time
var END_MIN      = 0;
var DAYS         = [1,2,3,4,5];            // 0=Sun … 6=Sat  (Mon–Fri here)
var LEAD_MIN     = 120;                    // minimum notice before a slot (minutes)
var EVENT_TITLE  = 'Intro call — {name} × Cartier Romero';
var NOTIFY_EMAIL = '';                     // optional: email yourself on each booking (e.g. 'carti.romero@gmail.com')
// IMPORTANT: set the project time zone to America/New_York in
// Project Settings (gear icon) so the hours above are interpreted as ET.
// -------------------------------------------

function doGet(e){
  var action = (e && e.parameter && e.parameter.action) || 'slots';
  if (action === 'slots') return _json(getSlots(e.parameter.date));
  return _json({ ok:false, error:'unknown action' });
}

function doPost(e){
  try {
    var d = JSON.parse(e.postData.contents);
    if (d.action === 'book') return _json(book(d));
    return _json({ ok:false, error:'unknown action' });
  } catch (err) {
    return _json({ ok:false, error:String(err) });
  }
}

function _cal(){ return CalendarApp.getCalendarById(CAL_ID) || CalendarApp.getDefaultCalendar(); }

function getSlots(dateStr){
  if (!dateStr) return { ok:false, error:'missing date' };
  var p = dateStr.split('-').map(Number);
  var probe = new Date(p[0], p[1]-1, p[2], 12, 0, 0);
  if (DAYS.indexOf(probe.getDay()) < 0) return { ok:true, slots:[] };

  var winStart = new Date(p[0], p[1]-1, p[2], START_HOUR, START_MIN, 0);
  var winEnd   = new Date(p[0], p[1]-1, p[2], END_HOUR,   END_MIN,   0);
  var events   = _cal().getEvents(winStart, winEnd);
  var now = new Date(), slots = [];

  for (var t = new Date(winStart); t.getTime() + DURATION_MIN*60000 <= winEnd.getTime(); t = new Date(t.getTime() + STEP_MIN*60000)){
    var s = new Date(t), eIso = new Date(t.getTime() + DURATION_MIN*60000);
    if (s.getTime() < now.getTime() + LEAD_MIN*60000) continue;     // too soon
    var free = true;
    for (var i=0;i<events.length;i++){
      if (events[i].getStartTime() < eIso && events[i].getEndTime() > s){ free = false; break; }
    }
    if (free) slots.push(s.toISOString());
  }
  return { ok:true, slots:slots, tz:Session.getScriptTimeZone() };
}

function book(d){
  if (!d.start) return { ok:false, error:'missing time' };
  var start = new Date(d.start);
  var end   = new Date(start.getTime() + DURATION_MIN*60000);
  var cal   = _cal();

  // re-check it's still open (prevents double-booking)
  var ev = cal.getEvents(start, end);
  for (var i=0;i<ev.length;i++){
    if (ev[i].getStartTime() < end && ev[i].getEndTime() > start)
      return { ok:false, error:'That time was just taken — please pick another.' };
  }

  var name = (d.name||'Guest').toString().substring(0,80);
  var title = EVENT_TITLE.replace('{name}', name);
  var desc = 'Booked from your website.\n\nName: '+(d.name||'')+
             '\nEmail: '+(d.email||'')+'\nPhone: '+(d.phone||'')+
             '\n\nNotes:\n'+(d.message||'(none)');
  var opts = { description: desc };
  if (d.email){ opts.guests = d.email; opts.sendInvites = true; }

  var event = cal.createEvent(title, start, end, opts);
  if (NOTIFY_EMAIL){
    MailApp.sendEmail(NOTIFY_EMAIL, 'New booking: '+name,
      name+' booked '+start+'\n\n'+desc);
  }
  return { ok:true, id:event.getId() };
}

function _json(obj){
  return ContentService.createTextOutput(JSON.stringify(obj))
         .setMimeType(ContentService.MimeType.JSON);
}
